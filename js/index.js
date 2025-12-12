function calculateGrade() {
  const math = parseFloat(prompt("Enter Math mark:"));
  const science = parseFloat(prompt("Enter Science mark:"));
  const english = parseFloat(prompt("Enter English mark:"));
  const history = parseFloat(prompt("Enter History mark:"));
  const geography = parseFloat(prompt("Enter Geography mark:"));

  const total = math + science + english + history + geography;
  const average = total / 5;

  let grade;
  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  alert("Total Marks: " + total + "\nAverage: " + average.toFixed(2) + "\nGrade: " + grade);
}
