import { useState } from "react";
import { FaStar } from "react-icons/fa";

const StarRating = ({ noOfStars = 5 }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  function handleClick(getCurrentIndex) {
    setRating(getCurrentIndex);
  }

  function handleMouseEnter(getCurrentIndex) {
    setHover(getCurrentIndex);
  }

  function handleMouseLeave() {
    setHover(rating);
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-indigo-900 flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10 shadow-2xl text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Star Rating</h1>

        <p className="text-gray-300 mb-8">
          Click a star to rate your experience
        </p>

        <div className="flex gap-3 justify-center">
          {[...Array(noOfStars)].map((_, index) => {
            index += 1;

            return (
              <FaStar
                key={index}
                onClick={() => {
                  handleClick(index);
                }}
                onMouseEnter={() => {
                  handleMouseEnter(index);
                }}
                onMouseLeave={handleMouseLeave}
                size={50}
                className={`cursor-pointer transition-all duration-200 hover:scale-125 ${
                  index <= (hover || rating)
                    ? "text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                    : "text-gray-500"
                }`}
              />
            );
          })}
        </div>

        <div className="mt-8">
          <span className="inline-block px-5 py-2 rounded-full bg-white/10 text-white font-semibold">
            Rating: {rating} / {noOfStars}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StarRating;
