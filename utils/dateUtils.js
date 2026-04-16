function isSunday(date) {
  return new Date(date).getDay() === 0;
}

function sameDay(d1, d2) {
  return new Date(d1).toDateString() === new Date(d2).toDateString();
}

module.exports = {
  isSunday,
  sameDay
};
