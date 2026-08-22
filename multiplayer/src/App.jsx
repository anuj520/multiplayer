import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Handler } from "./components/handler"
import { SingUp } from "./Authntication/SignUp"
import { SingIn } from "./Authntication/SignIn"
import { Loading } from "./Loading/Loading"
import { Pratices } from "./pratice"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"


function App() {

  const queryClient = new QueryClient()

const router = createBrowserRouter([
{
  path:"/",
  element: <Handler/>
} , 
{
path:"/sinup",
element: <SingUp/>
},
{
path: "/signIn",
element: <SingIn/>  
}
])  
  return (
  <QueryClientProvider client={queryClient}> 
  <RouterProvider router={router}/>
  </QueryClientProvider> 
  )
}

export default App
