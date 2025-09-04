const FavoritePage = ({ favorites }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorite products yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {favorites.map((product) => (
            <div key={product.model} className="border p-2 rounded">
              <img src={product.image} alt={product.model} className="h-32 w-full object-cover mb-2" />
              <h3>{product.model}</h3>
              <p>{product.description}</p>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritePage;