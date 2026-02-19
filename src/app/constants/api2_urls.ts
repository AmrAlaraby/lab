
import { environment } from "../../environments/environment.development";


const domain2 = environment.Domain2;

export const API_URLS2 ={
    AllProducts: domain2 +'products',
    singleProduct: domain2 +'products',
    searchProducts: domain2+'products/search?q='
}