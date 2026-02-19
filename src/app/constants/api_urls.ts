import { single } from "rxjs";
import { environment } from "../../environments/environment.development";

const domain =environment.Domain;





export const API_URLS = {
    products : domain + 'products',
    singleProduct : domain + `products`,
    login : domain + 'auth/login',
};