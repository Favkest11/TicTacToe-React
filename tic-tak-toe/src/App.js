import React, { useState, useEffect } from "react";
export function Board() {
const [sign,setSign]=useState(false);
const [nextMove,setNextMove]=useState("X");
const [winner,setWinner]=useState(null);
const [draw,setDraw]=useState(false);
const [matrix, setMatrix] = useState(
    Array(3).fill().map(() => Array(3).fill(undefined))
  );
 
  
  function handleClick(rowIndex, colIndex){
    if(matrix[rowIndex][colIndex] || winner )return;
    const newMatrix=matrix.map(r =>[...r]);
    const currentSign = sign ? "O" : "X";
      newMatrix[rowIndex][colIndex] = currentSign;
    setMatrix(newMatrix);
      setSign(!sign);
  setNextMove(sign ? "X" : "O");
  }
  function reset(){
    const newMatrix=Array(3).fill().map(()=>Array(3).fill(undefined));
        setMatrix(newMatrix);
    setSign(false);
      setNextMove("X");
    setWinner(null);
    setDraw(false);
  }
  function rules(matrix){
    for (let i = 0; i < 3; i++) {
        if(matrix[i][0] !== undefined && matrix[i][0] === matrix[i][1] && matrix[i][1] === matrix[i][2])      {
        return matrix[i][0];
        }
    }
      for(let y=0; y<3;y++){
      if(matrix[0][y] !== undefined && matrix[0][y] === matrix[1][y] && matrix[1][y] === matrix[2][y]){
         return matrix[0][y];
       }
        } 
        if (matrix[0][0] !== undefined && matrix[0][0] === matrix[1][1] && matrix[1][1] === matrix[2][2]) {
      return matrix[0][0];
  }
  if (
  matrix[0][2] !== undefined &&
    matrix[0][2] === matrix[1][1] &&
    matrix[1][1] === matrix[2][0]
  ) {
    return matrix[0][2];
  }
  
    
  
  }
  
  useEffect(()=>{
    const result = rules(matrix);
  if (result) {
    
    setWinner(result);

  }
  else{
    const drawCheck=matrix.flat().every((cell)=>cell!==undefined)
    if(drawCheck){
      setDraw(true);
    }
  }
  

},[matrix])


 return (
   <div id="bro">
    <h1>Tic Tac Toe</h1>
        <h3>
        {winner? `${winner} won` : draw ? "It's a draw" : `Next move: ${nextMove}`}</h3>
    <div className="board">
      {matrix.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <button
            key={`${rowIndex}-${colIndex}`}
            className="square"
            onClick={() => handleClick(rowIndex, colIndex)}
          >
            {cell}
          </button>
        ))
      )}
    </div>
    <button id="reset-btn" onClick={reset} >Reset game</button>
    </div>
  );
}

export default Board;
