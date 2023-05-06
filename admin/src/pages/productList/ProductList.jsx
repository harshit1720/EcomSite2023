import "./productList.css";
import { useEffect} from "react";
import ProductsItems from "../productItems/ProductsItems";
import { listProducts } from "../../Redux/Actions/ProductActions";
import { useDispatch, useSelector } from "react-redux";

export default function ProductList() {
  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products } = productList;

  const productDelete = useSelector((state) => state.productDelete);
  const { error: errorDelete, success: successDelete } = productDelete;

  useEffect(() => {
    dispatch(listProducts());
  }, [dispatch, successDelete]);

  return (
    <div className="product">
      <h1 className="productTitle">Products</h1>
      {errorDelete && errorDelete}
      {loading ? (
        loading
      ) : error  ? (
        error
      ) : (
        <ProductsItems products={products} />
      )}
    </div>
  );
}
