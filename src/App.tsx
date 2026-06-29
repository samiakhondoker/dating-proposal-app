import { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [selectedFood, setSelectedFood] = useState("");
  const [showNoMessage, setShowNoMessage] = useState(false);

  const restaurants = [
    "Pizza Hut 🍕",
    "KFC 🍗",
    "Sultan's Dine 🍛",
    "Madchef 🍔",
    "The Buffet Stories 🍽️",
  ];

  const foods = [
    "Pizza 🍕",
    "Burger 🍔",
    "Pasta 🍝",
    "Fried Chicken 🍗",
    "Ice Cream 🍨",
  ];

  return (
    <div className="main-container">
      <div className="card">
        <div className="hearts">❤️ ❤️ ❤️ ❤️ ❤️</div>

        {step === 1 && (
          <>
            <h1 className="title">💖 Dating Proposal 💖</h1>

            <p className="subtitle">Will You Go On A Date With Me?</p>

            <button className="next-btn" onClick={() => setStep(2)}>
              Yes 💕
            </button>

            <button
              className="option-btn"
              onClick={() => setShowNoMessage(true)}
            >
              No 😅
            </button>

            {showNoMessage && <p className="warning">Think Again 😄❤️</p>}
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="title">📅 Select Date</h1>

            <input
              type="date"
              className="date-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />

            <button
              className="next-btn"
              disabled={!selectedDate}
              onClick={() => setStep(3)}
            >
              Next →
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="title">⏰ Select Time</h1>

            <input
              type="time"
              className="date-input"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
            />

            <button
              className="next-btn"
              disabled={!selectedTime}
              onClick={() => setStep(4)}
            >
              Next →
            </button>
          </>
        )}

        {step === 4 && (
          <>
            <h1 className="title">🍽️ Restaurant</h1>

            {restaurants.map((restaurant) => (
              <button
                key={restaurant}
                className="option-btn"
                onClick={() => setSelectedRestaurant(restaurant)}
              >
                {restaurant}
              </button>
            ))}

            <button
              className="next-btn"
              disabled={!selectedRestaurant}
              onClick={() => setStep(5)}
            >
              Next →
            </button>
          </>
        )}

        {step === 5 && (
          <>
            <h1 className="title">🍕 Choose Food</h1>

            {foods.map((food) => (
              <button
                key={food}
                className="option-btn"
                onClick={() => setSelectedFood(food)}
              >
                {food}
              </button>
            ))}

            <button
              className="next-btn"
              disabled={!selectedFood}
              onClick={() => setStep(6)}
            >
              Finish ❤️
            </button>
          </>
        )}

        {step === 6 && (
          <>
            <h1 className="title">🎉 Hurray! 🎉</h1>

            <p className="final-text">We Are Going On A Date ❤️</p>

            <div className="result-box">
              <p>
                <strong>📅 Date:</strong> {selectedDate}
              </p>

              <p>
                <strong>⏰ Time:</strong> {selectedTime}
              </p>

              <p>
                <strong>🍽️ Restaurant:</strong> {selectedRestaurant}
              </p>

              <p>
                <strong>🍕 Food:</strong> {selectedFood}
              </p>
            </div>

            <p className="love-text">❤️ Can't Wait To See You ❤️</p>
          </>
        )}
      </div>
    </div>
  );
}
