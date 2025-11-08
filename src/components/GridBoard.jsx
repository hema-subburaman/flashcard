import React, { useState, useMemo, useEffect } from 'react'
import Card from './Card'

const GridBoard = () => {

  const data = useMemo(() =>{

    const baseData = Array.from({length:10},(_,i) => i+1);
    return [...baseData,...baseData].sort(() => Math.random() - 0.5);

  }, []);
  
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Timer
  useEffect(() => {
    let timer;
    if (!gameOver) {
      timer = setInterval(() => setTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [gameOver]);

  // Check game finished
  useEffect(() => {
    if (matchedCards.length === 10) {
      setGameOver(true);
    }
  }, [matchedCards]);

  const handleClick = (index) => {
  
    if(flippedCards.includes(index) || matchedCards.includes(data[index])) return;

    const newFlippedCard = [...flippedCards,index];
    setFlippedCards(newFlippedCard);

    if(newFlippedCard.length === 2){
      setMoves((prev) => prev + 1);
      const [first, second] = newFlippedCard;
      if(data[first] === data[second]){
        setMatchedCards([...matchedCards, data[first]]);
        setFlippedCards([]);
      }
      else{
      setTimeout(() => setFlippedCards([]), 800);
      }
    }
  };

  const resetGame = () => {
    window.location.reload();
  };

  if (gameOver) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <h2 className="text-2xl font-bold text-purple-800">🎉 Game Completed!</h2>
        <p className="text-lg font-medium">⏱️ Time: {time} seconds</p>
        <p className="text-lg font-medium">🎯 Moves: {moves}</p>
        <button
          onClick={resetGame}
          className="bg-purple-700 text-white px-6 py-2 rounded-lg text-lg shadow hover:bg-purple-900 transition"
        >
          🔁 Play Again
        </button>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-5 justify-center items-center gap-6'>
      {data.map((item,index) => (
    <Card 
    key={index}
    data={item}
    index={index}
 
    handleClick = {handleClick}
    flipped={
      flippedCards.includes(index) || matchedCards.includes(item)
    }

    />
    ))}
    </div>
  )
};

export default GridBoard
