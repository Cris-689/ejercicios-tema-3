import React from "react";
import heroes from "../data/heroes.json";

export interface Hero {
  superhero: string;
  publisher: string;
  alter_ego: string;
  first_appearance: string;
  characters: string;
}

interface Props {
  publisher: string;
}

export const Listado: React.FC<Props> = ({ publisher }) => {
  const allHeroes = heroes as Hero[];
  const filtrados = allHeroes.filter(h => h.publisher === publisher);

  const isList = publisher === "Marvel Comics";

  if (isList) {
    return (
      <ul>
        {filtrados.map((hero, index) => (
          <li key={index}>{hero.superhero}</li>
        ))}
      </ul>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Héroe</th>
          <th>Alter ego</th>
          <th>Primera aparición</th>
        </tr>
      </thead>
      <tbody>
        {filtrados.map((hero, index) => (
          <tr key={index}>
            <td>{hero.superhero}</td>
            <td>{hero.alter_ego}</td>
            <td>{hero.first_appearance}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
export default Listado;