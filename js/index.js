const form = document.getElementById("gradeForm");
const resultBox = document.getElementById("result");

const subjects = ["math", "science", "english", "history", "geography"];

if (form && resultBox) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Read and validate marks
    const marks = subjects.map((key) => {
      const input = form.elements[key];
      const value = input ? input.valueAsNumber : NaN;
      return Number.isFinite(value) ? value : NaN;
    });

    const invalid = marks.some((mark) => Number.isNaN(mark) || mark < 0 || mark > 100);
    if (invalid) {
      showResult("Please enter valid marks between 0 and 100 for all subjects.", true);
      return;
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / subjects.length;
    const grade = calculateGrade(average);

    const message = `Total Marks: ${total}, Average: ${average.toFixed(2)}, Grade: ${grade}`;
    showResult(message, false);
  });
}

function calculateGrade(score) {
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "F";
}

function showResult(message, isError) {
  resultBox.textContent = message;
  resultBox.classList.toggle("error", isError);
  resultBox.style.display = "block";
}



