import { useEffect, useState } from "react";

export default function BackendCallTest() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000") 
      .then((res) => res.json())
      .then((data) => {
        setCards(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.toString());
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Test Cards from Backend:</h2>
      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            {card.name} (Cost: {card.cost})
          </li>
        ))}
      </ul>
    </div>
  );
}