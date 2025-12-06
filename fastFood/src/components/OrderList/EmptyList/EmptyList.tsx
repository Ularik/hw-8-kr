const EmptyList = () => {
    return (
      <div className="h-screen text-2xl text-gray-500 flex items-center justify-center">
        <div>
          <p>Order is empty!</p>
          <p>Please add some items.</p>
        </div>
      </div>
    );
}

export default EmptyList;