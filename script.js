//Leo Mulholland
//May 27th, 2026
//fortune-teller

const salaries = ['60,000', '70,000', '541,566'];
const jobs = ['Youtuber', 'Big Youtuber', 'Biggest Youtuber in the world'];

let randomIndex = () => Math.floor(Math.random() * salaries.length);

document.querySelector('.roll').onclick = function() {
    const user = "Mikey";
    const randomJob = jobs[randomIndex()];
    const randomSalary = salaries[randomIndex()];
    const userFortune = `In 15 years ${user} will be a ${randomJob} and earn $${randomSalary} per year.`;
    document.querySelector('.fortune-text').textContent = userFortune
};