import {
  ORDER_DELIIVERED_FAIL,
  ORDER_DELIIVERED_REQUEST,
  ORDER_DELIIVERED_RESET,
  ORDER_DELIIVERED_SUCCESS,
  ORDER_LIST_FAIL,
  ORDER_LIST_REQUEST,
  ORDER_LIST_SUCCESS,
} from "../Constants/OrderConstants";

//ALL PRODUCTS ADMIN
export const orderListReducer = (state = { orders: [] }, action) => {
  switch (action.type) {
    case ORDER_LIST_REQUEST:
      return { loading: true };
    case ORDER_LIST_SUCCESS:
      return { loading: false, orders: action.payload };
    case ORDER_LIST_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

//ORDER DETAILS
export const orderDeliveredReducer = (state = {}, action) => {
  switch (action.type) {
    case ORDER_DELIIVERED_REQUEST:
      return {loading: true};
    case ORDER_DELIIVERED_SUCCESS:
      return {loading: false , success:true};
    case ORDER_DELIIVERED_FAIL:
      return {loading: false , error : action.payload};
    case ORDER_DELIIVERED_RESET:
      return {};
     
    default:
      return state;
  }
};
