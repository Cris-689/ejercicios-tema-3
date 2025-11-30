import { useParams } from "react-router-dom";

export const Home = () => {
  const params = useParams();
  if (params.nombre === "Morgado") {
      return (
      <>
        <h1>Hola, Morgado</h1>
        <img src="../assets/images/img1" alt="Imagen avatar 1" />
      </>
      );
    } else if (params.nombre === "Domingo") {
      return (
      <>
        <h1>Hola, Domingo</h1>
        <img src="../assets/images/img2" alt="Imagen avatar 2" />
      </>
      );
    } else {
      return( 
        <>
          <h2>Hola, {params.nombre}</h2>
          <img src="../assets/images/img3" alt="Imagen avatar 3" />
        </>
        );
    }
};