const ProductCard = ({ data }) => {
  return (
    <div className="productcard-wrapper">
      <h3>{data.title}</h3>
      <div className="image-wrapper">
         <img src={data.image} alt={data.title} />
      </div>
    </div>
    
  );
};

export default ProductCard;