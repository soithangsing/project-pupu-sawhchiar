import {StrictMode} from "react";
import { createRoot } from 'react-dom/client';
import {RouterProvider, createRouter} from '@tanstack/react-router';
import {routeTree} from './routeTree.gen';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";  
// import { queries } from "@testing-library/react";

const router = createRouter({routeTree});
const queryClient = new QueryClient({
   defaultOptions: {
      queries: {
         experimental_prefetchInRender: true,
      }
}}
);

const App = () => {

   return (
   <StrictMode>
      <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      </QueryClientProvider>
   </StrictMode>
   )
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);

//  <Sawhchiar name="Veggie Sawhchiar" desc="Premium Paneer sawhchiar" image={"/public/sawhchiar/sawhchiar.jpeg"} />
//     <Sawhchiar name="Chicken Sawhchiar" desc="The wholesome flavour of tender chicken marinated in spices in Sawhchiar" image={"/public/sawhchiar/sawhchiar2.jpeg"} />
//     <Sawhchiar name="Beef Sawhchiar" desc="The Delicious Taste of Zogam Beef in Sawhchiar" image={"/public/sawhchiar/sawhchiar3.jpeg"} />