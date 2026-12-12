import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
const Cursor = () => {
 const ref = useRef<HTMLDivElement>(null);
 useEffect(() => {
  if (!matchMedia("(pointer: fine)").matches) return;
  const node = ref.current;
  if (!node) return;
  const move = (e: MouseEvent) => {
   node.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
   node.style.opacity = (e.target as Element | null)?.closest("a,button,[data-cursor]") ? "0" : "1";
  };
  const leave = () => {node.style.opacity = "0";};
  document.addEventListener("mousemove",move);document.addEventListener("mouseleave",leave);
  return () => {document.removeEventListener("mousemove",move);document.removeEventListener("mouseleave",leave);};
 },[]);
 return <div className="cursor-main" ref={ref} aria-hidden="true"/>;
};
export default Cursor;
