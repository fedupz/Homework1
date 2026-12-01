
const quiz = [
    {
        question: "Какой цвет небо?",
        options: ["1. Красный", "2. Синий", "3. Зеленый"],
        correctAnswer: 2
    },
    {
        question: "Сколько дней в неделе?",
        options: ["1. Шесть", "2. Семь", "3. Восемь"],
        correctAnswer: 2
    },
    {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["1. Четыре", "2. Пять", "3. Шесть"],
        correctAnswer: 2
    }
];

function playQuiz() {
    let correctCount = 0;

    for (let i = 0; i < quiz.length; i++) {
        let answerNumber;

        while (true) {
            const answer = prompt(
                `${quiz[i].question}\n${quiz[i].options.join('\n')}`
            );

            if (answer === null) {
                alert('Игра отменена.');
                return;
            }

            answerNumber = Number(answer.trim());

            if (
                answer.trim() === '' ||
                !Number.isInteger(answerNumber) ||
                answerNumber < 1 ||
                answerNumber > quiz[i].options.length
            ) {
                alert('Некорректный ответ. Попробуйте ещё раз.');
                continue;
            }

            break;
        }

        if (answerNumber === quiz[i].correctAnswer) {
            correctCount++;
        }
    }

    alert(`Викторина завершена! Правильных ответов: ${correctCount} из ${quiz.length}.`);
}