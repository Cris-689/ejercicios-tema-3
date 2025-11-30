import { Outlet } from "react-router-dom";

export function News() {
    return (
        <div>
            <h1> Noticias </h1>
            <Outlet />
        </div>
    )
}
export function Igualdad() {
    return <h1>Seccion Igualdad</h1>;
}
export function Jefatura() {
    return <h1>Seccion Jefatura</h1>;
}