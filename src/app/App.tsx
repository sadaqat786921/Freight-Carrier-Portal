import { RouterProvider } from "react-router"
import { router } from "@/router"
import Toaster from "@/components/ui/Toaster"

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}
