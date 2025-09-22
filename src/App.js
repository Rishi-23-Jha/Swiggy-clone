
import './App.css';
import Header from './components/Header'
import Body from './components/Body';
import About from './components/About';
import Cart from './components/Cart'
import { createBrowserRouter, RouterProvider,Outlet} from 'react-router-dom'
import RestaurantMenu from './components/RestaurantMenu'; 
import { Provider } from 'react-redux';
import store from './utils/store';

function App() {
  return (
    <div className="App">
     
       <Header/>
      <Outlet/>
 
     
    </div>
  );
}

const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        path: '/about',
        element: <About/>
      },
      {
        path: '/',
        element: <Body/>
      },
      {
        path:'/restaurant/:id',
        element: <RestaurantMenu/>
      },
     {
       path: '/cart',
      element: <Cart/>}
    ]
  },
])

export default function Root() {
  return (
    <Provider store={store}>
      <RouterProvider router={AppRouter} />
    </Provider>
  );
}

