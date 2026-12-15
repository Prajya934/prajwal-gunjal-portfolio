import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Portfolio from "./Portfolio";
const MyWorks = lazy(() => import("./pages/MyWorks"));

export default function App(){
 return <BrowserRouter basename={import.meta.env.BASE_URL}><Routes>
  <Route path="/" element={<Portfolio/>}/>
  <Route path="/myworks" element={<Suspense fallback={<p>Loading projects…</p>}><MyWorks/></Suspense>}/>
 </Routes></BrowserRouter>
}
