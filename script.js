
const jsonString = `[
    {
        "name": "Divine Amaize",
        "scores": {"math": 85, "english": 78, "physics": 90}
    },
    {
        "name": "Chidi Okafor",
        "scores": {"math": 45, "english": 52, "physics": 48}
    },
    {
        "name": "Amina Bello",
        "scores": {"math": 60, "english": 55, "physics": 65}
    },
    {
        "name": "Tunde Bakare",
        "scores": {"math": 40, "english": 35, "physics": 50}
    }
]`;


const students = JSON.parse(jsonString);


const tableBody = document.getElementById('results-table-body');


students.forEach(student => {
 
    const scoreValues = Object.values(student.scores);
    
   
    const totalScore = scoreValues.reduce((sum, score) => sum + score, 0);
    
   
    const average = (totalScore / scoreValues.length).toFixed(1);
    
    
    const isPassed = average >= 50;
    const statusText = isPassed ? "Pass" : "Fail";
    const statusClass = isPassed ? "pass" : "fail";

  
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${student.name}</td>
        <td>${average}%</td>
        <td class="${statusClass}">${statusText}</td>
    `;
    
    tableBody.appendChild(row);
});