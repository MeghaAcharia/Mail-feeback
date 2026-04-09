import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import Mail from './pages/mail';
import Mail2 from './pages/mail2';

import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "mail",
    element: <Mail/>,
  },
  {
    path: "mail2",
    element: <Mail2/>,
  }
]);

ReactDOM.render(
  <>
    <RouterProvider router={router}/>

  </>,
  document.getElementById('root')
);


