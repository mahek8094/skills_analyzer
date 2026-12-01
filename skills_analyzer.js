const skills = [
  { name: "HTML5", score: 85 },
  { name: "CSS3", score: 70 },
  { name: "JavaScript", score: 92 },
  { name: "Git & GitHub", score: 65 }
];

let totalScore = 0;

console.log("--- Skills Evaluation ---");

for (const skill of skills) {
  let level;

  if (skill.score >= 80) {
    level = "Advanced";
  } else if (skill.score >= 60) {
    level = "Intermediate";
  } else {
    level = "Beginner";
  }

  totalScore += skill.score;
  console.log(`${skill.name} | Score: ${skill.score} | Level: ${level}`);
}

const averageScore = (totalScore / skills.length).toFixed(1);

console.log("--- Summary ---");
console.log(`Total Skills Evaluated: ${skills.length}`);
console.log(`Overall Average Score: ${averageScore}`);