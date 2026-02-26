const participants = [
  { name: 'алена', score: 85 },
  { name: 'полина', score: 92 },
  { name: 'ксюша', score: 78 },
  { name: 'лера', score: 95 },
  { name: 'лиза', score: 88 }
];
function getWinnerName(users) {
  if (users.length === 0) return "массив пуст";
  const winner = users.reduce((prev, current) => {
    return (current.score > prev.score) ? current : prev;
  });
  return winner.name;
}
console.log(`Победитель: ${getWinnerName(participants)}`);