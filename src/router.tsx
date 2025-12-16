import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import DefaultPage from './pages';
import SuccessPopUp from './pages/success.popup';

export default function Router() {
  return (
    <RouterProvider router={routes} />
  )
}

const basePath = '/';

const routes = createBrowserRouter([
  {
    path: basePath,
    element: <DefaultPage />,
  },
  {
    path: `${basePath}success`,
    element: <SuccessPopUp />,
  }
])
