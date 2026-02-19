import { Routes } from '@angular/router';
import { Products } from './Pages/products/products';
import { NotFound } from './Pages/not-found/not-found';
import { Home } from './Pages/home/home';
import { About } from './Pages/about/about';
import { Contact } from './Pages/contact/contact';
import { ProductDetails } from './Pages/product-details/product-details';
import { Registeration } from './Pages/registeration/registeration';
import { Login } from './Pages/login/login';
import { ProductPage } from './Pages/product-page/product-page';
import { LoginApi } from './Pages/login-api/login-api';
import { authGuard } from './gaurds/auth-guard';

export const routes: Routes = [
    {
        path:'',redirectTo:'home',pathMatch:'full'
    },
    {
        path:'home',component:Home
    },
    {
        path:'about',component:About
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'product/:id',component:ProductDetails
    },
    {
        path: 'products',component: ProductPage
    },
    {
        path: 'register',component: Registeration,canActivate:[authGuard]
    },
    {
        path: 'login',component: LoginApi ,canActivate:[authGuard]
    },
    {
        path:'**',component: NotFound
    }
];
