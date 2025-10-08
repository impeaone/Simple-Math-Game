// levels: Primary, Secondary, Difficult, End
// level :    1   ,     2    ,    3     ,  4
let level = 1;
let q = 0;
let all = 1;
let correct = 0;
let levels = ["", "Primary", "Secondary", "Advanced", "End"];
let qs = [ "",
    "2 + 2", "12 - 23", "123 * 3", "120 / 24", "342 - 123", "2 * 2 + 2", "3 - 10 * 2", "0 * 1233423423", "324 - 1", "-10 * -3",
    "1 = 2", "2*3 = 6", "3-0 > 4", "1-4*0 < 0", "43 ≠ 34", "23-12*3 = 10*2-33", "23-32 <= 32", "234 = 123+112", "344-45*344 = 2334-5544+3344", "333*2-123+1 >= 545",
    "010 + 001", "011 + 011", "110 - 010", "101 * 10", "1101 & 1011", "1001 | 0101", "1110 ^ 0110", "001 + 101 + 010", "0110 - 0010", "010 + 001",
]
let answer = ["",
    "4", "-11", "369", "5", "219", "6", "-17", "0", "323", "30",
    "false", "true", "false", "false", "true", "true", "true", "false", "false", "false",
    "011", "110", "100", "1010", "1001", "1101", "1000", "1000", "0100", "011",
]

let seconds = 0;
let timerInterval;
function timerUpdate() {
    const minutes = Math.floor(seconds / 60);
    const newSeconds = seconds % 60;
    const display = `Time left: ${minutes.toString()}:${newSeconds.toString().padStart(2, '0')}`;
    document.getElementById('time-left').textContent = display;
}
setInterval(function () {
    seconds++;
    timerUpdate();
}, 1000);

document.getElementById('submit').addEventListener('click', function() {
    let input = document.getElementById('input').value;
    if (input === ""){return;}
    if(input === answer[all]){
        q++;
        all++;
        correct++;
        document.getElementById('result').textContent = `Correct: ${correct}, Incorrect:${q-correct}`;
    } else {
        q++;
        all++;
        document.getElementById('result').textContent = `Correct: ${correct}, Incorrect:${q-correct}`;
    }
    document.getElementById('input').value = '';
    par = document.getElementById('answer').textContent = qs[all];
    if (all === 11 || all === 21 || all === 31){
        if(correct === 0){
            location.reload(true);
            alert("Вы не прошли тест, можете попробовать заново.1");
            return;
        }
        console.log(q, correct);
        if (correct * 100 / q < 80) {
            location.reload();
            alert("Вы не прошли тест, можете попробовать заново.2");
            return;
        }
        document.getElementById('result').textContent = '';
            q = 0;
        correct = 0;
        level++;
        document.getElementById('level').textContent = "Level: "+levels[level];
        if (level >= 4) {
            console.log(52);
            location.reload();
            alert("Поздравляем! Вы прошли тест.");
            return;
        }
    }
});


alert(`
        Добро пожаловать на тест
        Вы можете пройти три уровня сложности, правильно отвечая на вопросы.

        Уровни сложности
            1. Начальный уровень (работа с десятичными числами)
                Ответом к каждому вопросу на этом уровне является десятичное число

            2. Средний уровень (работа с операторами)
                Ответом к каждому вопросу на этом уровне является булевое число (true/false)
                
            3. Продвинутый уровень (работа с двоичными числами)
            Ответом к каждому вопросу является двоичное число
        
       Условия перехода на следующий уровень
           Более 80% правильных ответов на уровне
    
       Условия завершения игры
           Успех: Завершение продвинутого уровня
           Неудача: Менее 80% правильных ответов на любом уровне
`);