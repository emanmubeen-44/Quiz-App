 const quizData = [
      {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correctIndex: 3
      },
      {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
        correctIndex: 1
      },
      {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hypertext Markdown Language", "HighText Machine Language", "Hyperlink Markup Language"],
        correctIndex: 0
      },
      {
        question: "What year was JavaScript launched?",
        options: ["1996", "1995", "1994", "None of the above"],
        correctIndex: 1
      }
    ];

    const questionText = document.getElementById('questionText');
    const answerList = document.getElementById('answerList');
    const submitBtn = document.getElementById('submitBtn');
    const quizBox = document.getElementById('quizBox');

    let currentQuestion = 0;
    let score = 0;

    function loadQuestion() {
      const q = quizData[currentQuestion];
      questionText.textContent = `Q${currentQuestion + 1}. ${q.question}`;
      answerList.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const label = document.createElement('label');
        label.className = 'answer-option';
        label.innerHTML = `                                                                                      
          <input type="radio" name="answer" value="${idx}" />
          ${opt}
        `;
        answerList.appendChild(label);
      });
    }
    loadQuestion();


    function getSelectedAnswer() {
      const selected = document.querySelector('input[name="answer"]:checked');
      console.log(selected);
      
      return selected ? parseInt(selected.value) : null;
    }

    submitBtn.addEventListener('click', () => {
      const selectedAnswer = getSelectedAnswer();
      if (selectedAnswer === null) {
        alert("Please select an answer before submitting.");
        return;
      }

      if (selectedAnswer === quizData[currentQuestion].correctIndex) {
        score++;
      }

      currentQuestion++;

      if (currentQuestion < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    });

    function showResult() {
      quizBox.innerHTML = `
        <p class="result">You scored ${score} out of ${quizData.length}</p>
        <button class="restart-btn" onclick="location.reload()">Restart Quiz</button>
      `;
    }
