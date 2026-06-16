document.addEventListener('DOMContentLoaded', () => {
  // --- การประกาศตัวแปรควบคุมสถานะ (State Variables) ---
  let currentIndex = 0;
  let userAnswers = Array(quizQuestions.length).fill(null);
  let flaggedQuestions = Array(quizQuestions.length).fill(false);
  let submittedStates = Array(quizQuestions.length).fill(false); // สำหรับตรวจสอบในโหมดฝึกฝน
  let quizMode = 'practice'; // 'practice' หรือ 'exam'
  let secondsElapsed = 0;
  let timerInterval = null;
  let isQuizSubmitted = false;

  // --- ฟังก์ชันช่วยเหลือเกี่ยวกับการจัดการ Lucide Icons ---
  const safeCreateIcons = () => {
    try {
      if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    } catch (e) {
      console.warn('Lucide icons failed to render:', e);
    }
  };

  // --- อ้างอิง DOM Elements ---
  const currentQuestionNumEl = document.getElementById('current-question-num');
  const questionTypeBadgeEl = document.getElementById('question-type-badge');
  const timerDisplayEl = document.getElementById('timer-display');
  const quizProgressBarEl = document.getElementById('quiz-progress-bar');
  const questionTextEl = document.getElementById('question-text');
  const questionCodeBlockEl = document.getElementById('question-code-block');
  const questionCodeEl = document.getElementById('question-code');
  const answersContainer = document.getElementById('answers-container');
  const choicesGrid = document.getElementById('choices-grid');
  const fillBlankWrapper = document.getElementById('fill-blank-wrapper');
  const blankAnswerInput = document.getElementById('blank-answer-input');
  const btnSubmitBlank = document.getElementById('btn-submit-blank');
  const blankFeedbackEl = document.getElementById('blank-feedback');
  const explanationPanel = document.getElementById('explanation-panel');
  const explanationTextEl = document.getElementById('explanation-text');
  
  const btnPrevQuestion = document.getElementById('btn-prev-question');
  const btnNextQuestion = document.getElementById('btn-next-question');
  const btnFlagQuestion = document.getElementById('btn-flag-question');
  
  const modePracticeBtn = document.getElementById('mode-practice');
  const modeExamBtn = document.getElementById('mode-exam');
  const questionNavGrid = document.getElementById('question-nav-grid');
  const btnSidebarSubmitQuiz = document.getElementById('btn-sidebar-submit-quiz');
  const btnSidebarResetQuiz = document.getElementById('btn-sidebar-reset-quiz');
  
  const quizAppContainer = document.getElementById('quiz-app-container');
  const resultsScreen = document.getElementById('results-screen');
  const resultScoreNumEl = document.getElementById('result-score-num');
  const resultPercentNumEl = document.getElementById('result-percent-num');
  const resultCorrectCountEl = document.getElementById('result-correct-count');
  const resultIncorrectCountEl = document.getElementById('result-incorrect-count');
  const resultTimeSpentEl = document.getElementById('result-time-spent');
  const btnResultRestart = document.getElementById('btn-result-restart');
  const btnResultReview = document.getElementById('btn-result-review');
  const themeToggleBtn = document.getElementById('theme-toggle');

  // --- ระบบธีม (Theme Management) ---
  const initializeTheme = () => {
    const savedTheme = localStorage.getItem('python-quiz-theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  };

  const toggleTheme = () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('python-quiz-theme', newTheme);
    updateThemeIcon(newTheme);
  };

  const updateThemeIcon = (theme) => {
    if (theme === 'light') {
      themeToggleBtn.innerHTML = '<i data-lucide="sun"></i>';
    } else {
      themeToggleBtn.innerHTML = '<i data-lucide="moon"></i>';
    }
    safeCreateIcons();
  };

  themeToggleBtn.addEventListener('click', toggleTheme);

  // --- ระบบตัวจับเวลา (Timer Management) ---
  const startTimer = () => {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      secondsElapsed++;
      timerDisplayEl.textContent = formatTime(secondsElapsed);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerInterval);
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- เริ่มต้นใช้งาน Sidebar Navigator ---
  const gridScrollUpBtn = document.getElementById('grid-scroll-up');
  const gridScrollDownBtn = document.getElementById('grid-scroll-down');

  const updateGridScrollIndicators = () => {
    if (!questionNavGrid) return;
    const scrollTop = questionNavGrid.scrollTop;
    const scrollHeight = questionNavGrid.scrollHeight;
    const clientHeight = questionNavGrid.clientHeight;

    if (scrollTop > 5) {
      gridScrollUpBtn.classList.add('visible');
    } else {
      gridScrollUpBtn.classList.remove('visible');
    }

    if (scrollTop + clientHeight < scrollHeight - 5) {
      gridScrollDownBtn.classList.add('visible');
    } else {
      gridScrollDownBtn.classList.remove('visible');
    }
  };

  if (questionNavGrid) {
    questionNavGrid.addEventListener('scroll', updateGridScrollIndicators);
    gridScrollUpBtn.addEventListener('click', () => {
      questionNavGrid.scrollBy({ top: -80, behavior: 'smooth' });
    });
    gridScrollDownBtn.addEventListener('click', () => {
      questionNavGrid.scrollBy({ top: 80, behavior: 'smooth' });
    });
    window.addEventListener('resize', updateGridScrollIndicators);
  }

  const buildSidebarNav = () => {
    questionNavGrid.innerHTML = '';
    quizQuestions.forEach((q, idx) => {
      const gridItem = document.createElement('button');
      gridItem.className = 'grid-item';
      gridItem.textContent = q.id;
      gridItem.title = `ข้อที่ ${q.id}`;
      gridItem.setAttribute('data-index', idx); // ผูกอินเด็กซ์ของคำถามไว้ที่แอตทริบิวต์ data-index
      
      gridItem.addEventListener('click', () => {
        if (isQuizSubmitted) {
          currentIndex = idx;
          renderQuestion();
          return;
        }
        
        currentIndex = idx;
        renderQuestion();
      });
      
      questionNavGrid.appendChild(gridItem);
    });
    updateSidebarNav();
  };

  const updateSidebarNav = () => {
    const items = questionNavGrid.querySelectorAll('.grid-item');
    items.forEach((item) => {
      try {
        const idx = parseInt(item.getAttribute('data-index'));
        
        // เอาคลาสเก่าออกทีละคลาสเพื่อความปลอดภัยและความเข้ากันได้ของเบราว์เซอร์เก่า
        item.classList.remove('active');
        item.classList.remove('answered');
        item.classList.remove('flagged');
        item.classList.remove('correct');
        item.classList.remove('incorrect');
        
        // คลาสสัญลักษณ์พื้นฐาน
        if (idx === currentIndex) {
          item.classList.add('active');
          // เลื่อนตัวเลือกปัจจุบันให้อยู่ในหน้าจออัตโนมัติ
          item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        if (userAnswers[idx] !== null && userAnswers[idx] !== '') {
          item.classList.add('answered');
        }
        
        if (flaggedQuestions[idx]) {
          item.classList.add('flagged');
        }
        
        // แสดงสีถูก/ผิด เมื่อส่งแบบทดสอบแล้ว หรืออยู่ในโหมดฝึกฝนและข้อนั้นถูกตรวจคำตอบแล้ว
        if (isQuizSubmitted || (quizMode === 'practice' && submittedStates[idx])) {
          if (checkSingleAnswer(idx)) {
            item.classList.add('correct');
          } else {
            item.classList.add('incorrect');
          }
        }
      } catch (err) {
        console.error('Error updating sidebar item at index:', err);
      }
    });
    // เรียกตรวจลูกศรเลื่อนขึ้นลงหลังเรนเดอร์/เปลี่ยนหน้าเสร็จ
    setTimeout(updateGridScrollIndicators, 100);
  };

  // --- ระบบตรวจสิทธิ์และประเมินผลคำตอบ ---
  const checkSingleAnswer = (idx) => {
    const q = quizQuestions[idx];
    const uAns = userAnswers[idx];
    
    if (uAns === null || uAns === undefined || uAns === '') return false;
    
    if (q.type === 'multiple-choice') {
      return parseInt(uAns) === q.answer;
    } else if (q.type === 'fill-blank') {
      const cleanInput = uAns.toString().trim();
      // เปรียบเทียบกับลิสต์ของคำตอบที่เป็นไปได้ (เฉลยแบบ Case-insensitive)
      return q.answer.some(ans => ans.toLowerCase() === cleanInput.toLowerCase());
    }
    return false;
  };

  // --- แสดงคำถาม (Question Rendering) ---
  const renderQuestion = () => {
    const q = quizQuestions[currentIndex];
    
    // 1. อัปเดตข้อมูลจำนวนข้อและประเภท
    currentQuestionNumEl.textContent = `ข้อที่ ${q.id} / ${quizQuestions.length}`;
    
    if (q.type === 'multiple-choice') {
      questionTypeBadgeEl.textContent = 'ข้อสอบปรนัย (30 ข้อ)';
      questionTypeBadgeEl.className = 'q-badge badge-choice';
    } else {
      questionTypeBadgeEl.textContent = 'ข้อสอบแบบเติมคำ (10 ข้อ)';
      questionTypeBadgeEl.className = 'q-badge badge-blank';
    }
    
    // 2. อัปเดต Progress Bar
    const progressPercent = ((currentIndex + 1) / quizQuestions.length) * 100;
    quizProgressBarEl.style.width = `${progressPercent}%`;
    
    // 3. แสดงคำถาม
    questionTextEl.textContent = q.question;
    
    // 4. จัดการบล็อกเขียนโค้ด (ถ้ามี)
    if (q.code) {
      questionCodeEl.textContent = q.code;
      questionCodeBlockEl.style.display = 'block';
    } else {
      questionCodeBlockEl.style.display = 'none';
    }
    
    // 5. ปรับเปลี่ยนรูปแบบการเลือกตามประเภทข้อสอบ
    choicesGrid.style.display = 'none';
    fillBlankWrapper.style.display = 'none';
    blankFeedbackEl.style.display = 'none';
    
    const isLocked = isQuizSubmitted || (quizMode === 'practice' && submittedStates[currentIndex]);
    
    if (q.type === 'multiple-choice') {
      renderChoices(q, isLocked);
    } else {
      renderFillBlank(q, isLocked);
    }
    
    // 6. จัดการกับการแสดงแผงเฉลยอธิบายคำตอบ
    if (isLocked) {
      explanationTextEl.textContent = q.explanation;
      explanationPanel.classList.add('show');
    } else {
      explanationPanel.classList.remove('show');
    }
    
    // 7. จัดการสถานะการเปิดปุ่มปักหมุด
    if (flaggedQuestions[currentIndex]) {
      btnFlagQuestion.classList.add('active');
      btnFlagQuestion.innerHTML = '<i data-lucide="bookmark-minus"></i>';
    } else {
      btnFlagQuestion.classList.remove('active');
      btnFlagQuestion.innerHTML = '<i data-lucide="bookmark"></i>';
    }
    
    // 8. จัดการปุ่มถอยหลัง/ไปหน้า
    btnPrevQuestion.disabled = currentIndex === 0;
    
    if (currentIndex === quizQuestions.length - 1) {
      btnNextQuestion.innerHTML = `ตรวจดูผลคะแนน <i data-lucide="award"></i>`;
      btnNextQuestion.className = 'btn-primary-action';
    } else {
      btnNextQuestion.innerHTML = `ถัดไป <i data-lucide="chevron-right"></i>`;
      btnNextQuestion.className = 'btn-primary-action';
    }
    
    // อัปเดตเมนูนำทางขวามือ
    updateSidebarNav();
    safeCreateIcons();
  };

  // --- แสดงตัวเลือกข้อสอบแบบปรนัย ---
  const renderChoices = (q, isLocked) => {
    choicesGrid.innerHTML = '';
    choicesGrid.style.display = 'grid';
    
    const prefixes = ['ก)', 'ข)', 'ค)', 'ง)'];
    
    q.choices.forEach((choice, idx) => {
      const choiceCard = document.createElement('div');
      choiceCard.className = 'choice-card';
      
      const prefixEl = document.createElement('span');
      prefixEl.className = 'choice-prefix';
      prefixEl.textContent = prefixes[idx];
      
      const textEl = document.createElement('span');
      textEl.className = 'choice-text';
      textEl.textContent = choice;
      
      choiceCard.appendChild(prefixEl);
      choiceCard.appendChild(textEl);
      
      // ตรวจหาคำตอบที่เคยตอบไป
      if (userAnswers[currentIndex] === idx) {
        choiceCard.classList.add('selected');
      }
      
      // ใส่สไตล์ข้อถูก/ผิดในกรณีที่มีการเฉลยแล้ว
      if (isLocked) {
        if (idx === q.answer) {
          choiceCard.classList.add('correct');
        } else if (userAnswers[currentIndex] === idx) {
          choiceCard.classList.add('incorrect');
        }
      }
      
      // จัดการกับคลิกเลือกตัวเลือก
      if (!isLocked) {
        choiceCard.addEventListener('click', () => {
          // เก็บคำตอบ
          userAnswers[currentIndex] = idx;
          
          // โหมดฝึกฝน: ล็อกคำตอบและเฉลยทันทีที่คลิกเลือก
          if (quizMode === 'practice') {
            submittedStates[currentIndex] = true;
            renderQuestion(); // สั่งเรนเดอร์ใหม่เพื่อล็อกและแสดงเฉลย
          } else {
            // โหมดปกติ: อัปเดตสถานะเลือกตัวเลือกที่จอเฉยๆ
            const allCards = choicesGrid.querySelectorAll('.choice-card');
            allCards.forEach(card => card.classList.remove('selected'));
            choiceCard.classList.add('selected');
            updateSidebarNav();
          }
        });
      }
      
      choicesGrid.appendChild(choiceCard);
    });
  };

  // --- แสดงแถบคำตอบสำหรับข้อสอบแบบเติมคำ ---
  const renderFillBlank = (q, isLocked) => {
    fillBlankWrapper.style.display = 'block';
    blankAnswerInput.value = userAnswers[currentIndex] || '';
    
    if (isLocked) {
      blankAnswerInput.disabled = true;
      btnSubmitBlank.style.display = 'none';
      
      const isCorrect = checkSingleAnswer(currentIndex);
      if (isCorrect) {
        blankFeedbackEl.textContent = 'คำตอบของคุณถูกต้อง! 🎉';
        blankFeedbackEl.className = 'blank-feedback correct';
      } else {
        const correctAnswers = q.answer.map(ans => `"${ans}"`).join(' หรือ ');
        blankFeedbackEl.textContent = `คำตอบไม่ถูกต้อง ❌ (เฉลยคือ: ${correctAnswers})`;
        blankFeedbackEl.className = 'blank-feedback incorrect';
      }
      blankFeedbackEl.style.display = 'block';
    } else {
      blankAnswerInput.disabled = false;
      
      // ในโหมดการสอบจริง จะไม่มีปุ่มส่งทีละข้อ ให้กรอกแล้วเซฟข้อมูลอัติโนมัติ
      if (quizMode === 'exam') {
        btnSubmitBlank.style.display = 'none';
      } else {
        btnSubmitBlank.style.display = 'block';
        btnSubmitBlank.textContent = 'ส่งคำตอบ';
      }
    }
  };

  // --- จัดการการกรอกและคลิกส่งข้อสอบเติมคำตอบ ---
  const handleBlankAnswerSubmit = () => {
    const inputVal = blankAnswerInput.value.trim();
    if (!inputVal) return;
    
    userAnswers[currentIndex] = inputVal;
    
    if (quizMode === 'practice') {
      submittedStates[currentIndex] = true;
    }
    
    renderQuestion();
  };

  btnSubmitBlank.addEventListener('click', handleBlankAnswerSubmit);
  
  // ซัพพอร์ตการกดปุ่ม Enter
  blankAnswerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      if (quizMode === 'practice') {
        handleBlankAnswerSubmit();
      } else {
        userAnswers[currentIndex] = blankAnswerInput.value.trim();
        updateSidebarNav();
        navigateNext();
      }
    }
  });

  // บันทึกคำตอบโหมดสอบจริงขณะกำลังพิมพ์คีย์บอร์ด
  blankAnswerInput.addEventListener('input', () => {
    if (quizMode === 'exam') {
      userAnswers[currentIndex] = blankAnswerInput.value;
      updateSidebarNav();
    }
  });

  // --- ปุ่มการเดินหน้าและถอยหลัง ---
  const navigateNext = () => {
    // บันทึกคำตอบช่องเติมคำปัจจุบันก่อนเปลี่ยนข้อกรณีหลุดโฟกัส
    if (quizQuestions[currentIndex].type === 'fill-blank' && !isQuizSubmitted) {
      userAnswers[currentIndex] = blankAnswerInput.value.trim();
    }

    if (currentIndex < quizQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      // หน้าสุดท้าย -> นำทางไปสรุปคะแนน
      confirmSubmitQuiz();
    }
  };

  const navigatePrev = () => {
    if (quizQuestions[currentIndex].type === 'fill-blank' && !isQuizSubmitted) {
      userAnswers[currentIndex] = blankAnswerInput.value.trim();
    }

    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  };

  btnNextQuestion.addEventListener('click', navigateNext);
  btnPrevQuestion.addEventListener('click', navigatePrev);

  // --- ปุ่มปักหมุดทบทวน ---
  btnFlagQuestion.addEventListener('click', () => {
    if (isQuizSubmitted) return;
    flaggedQuestions[currentIndex] = !flaggedQuestions[currentIndex];
    renderQuestion();
  });

  // --- เปลี่ยนสลับโหมดทำข้อสอบ ---
  const setQuizMode = (mode) => {
    if (userAnswers.some(ans => ans !== null && ans !== '')) {
      const confirmChange = confirm('การเปลี่ยนโหมดจะรีเซ็ตคำตอบที่ทำมาทั้งหมด คุณต้องการเปลี่ยนหรือไม่?');
      if (!confirmChange) return;
    }
    
    quizMode = mode;
    
    if (quizMode === 'practice') {
      modePracticeBtn.classList.add('active');
      modeExamBtn.classList.remove('active');
      document.getElementById('legend-correct-item').style.display = 'flex';
      document.getElementById('legend-incorrect-item').style.display = 'flex';
    } else {
      modePracticeBtn.classList.remove('active');
      modeExamBtn.classList.add('active');
      document.getElementById('legend-correct-item').style.display = 'none';
      document.getElementById('legend-incorrect-item').style.display = 'none';
    }
    
    resetQuiz();
  };

  modePracticeBtn.addEventListener('click', () => setQuizMode('practice'));
  modeExamBtn.addEventListener('click', () => setQuizMode('exam'));

  // --- การคำนวณสรุปผลคะแนนท้ายแบบทดสอบ ---
  const confirmSubmitQuiz = () => {
    const unansweredCount = userAnswers.filter(ans => ans === null || ans === '').length;
    let message = 'คุณยืนยันที่จะส่งแบบทดสอบทั้งหมดใช่หรือไม่?';
    
    if (unansweredCount > 0) {
      message = `คุณยังมีข้อที่ยังไม่ได้ทำอีกจำนวน ${unansweredCount} ข้อ คุณต้องการยืนยันส่งข้อสอบหรือไม่?`;
    }
    
    if (confirm(message)) {
      submitQuiz();
    }
  };

  const submitQuiz = () => {
    isQuizSubmitted = true;
    stopTimer();
    
    // คัดกรองคะแนน
    let totalScore = 0;
    quizQuestions.forEach((q, idx) => {
      if (checkSingleAnswer(idx)) {
        totalScore++;
      }
    });
    
    const percentage = Math.round((totalScore / quizQuestions.length) * 100);
    const correctCount = totalScore;
    const incorrectCount = quizQuestions.length - totalScore;
    
    // อัปเดตข้อมูลบนหน้าจอสรุปคะแนน
    resultScoreNumEl.textContent = totalScore;
    resultPercentNumEl.textContent = `${percentage}%`;
    resultCorrectCountEl.textContent = correctCount;
    resultIncorrectCountEl.textContent = incorrectCount;
    resultTimeSpentEl.textContent = formatTime(secondsElapsed);
    
    if (quizMode === 'practice') {
      document.getElementById('results-mode-text').textContent = 'สรุปคะแนนโหมดฝึกฝน';
    } else {
      document.getElementById('results-mode-text').textContent = 'สรุปคะแนนโหมดสอบจริง';
    }
    
    // ซ่อนแผงตัวแอปหลัก และเปิดแผงสรุปคะแนน
    quizAppContainer.style.display = 'none';
    resultsScreen.style.display = 'block';
    
    // ม้วนตัวขึ้นไปข้างบนสุดของหน้าจอ
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  btnSidebarSubmitQuiz.addEventListener('click', confirmSubmitQuiz);

  // --- ตรวจสอบทบทวนเฉลยอย่างละเอียด (Review mode) ---
  const reviewQuiz = () => {
    // ซ่อนแผงคะแนน และสลับกลับมาแผงข้อสอบ
    resultsScreen.style.display = 'none';
    quizAppContainer.style.display = 'grid';
    
    // ซ่อนปุ่มยื่นส่งข้อสอบใน Sidebar ด้านขวา
    btnSidebarSubmitQuiz.style.display = 'none';
    
    // แสดงเฉลยของข้อแรกสุด
    currentIndex = 0;
    renderQuestion();
  };

  btnResultReview.addEventListener('click', reviewQuiz);

  // --- รีเซ็ตเริ่มแบบทดสอบใหม่ทั้งหมด (Reset Quiz) ---
  const resetQuiz = () => {
    currentIndex = 0;
    userAnswers = Array(quizQuestions.length).fill(null);
    flaggedQuestions = Array(quizQuestions.length).fill(false);
    submittedStates = Array(quizQuestions.length).fill(false);
    isQuizSubmitted = false;
    secondsElapsed = 0;
    
    // รีเซ็ตการแสดงผลปุ่มควบคุม
    btnSidebarSubmitQuiz.style.display = 'flex';
    timerDisplayEl.textContent = '00:00';
    
    // จัดการเปลี่ยนกลับมาหน้าทดสอบหลัก
    resultsScreen.style.display = 'none';
    quizAppContainer.style.display = 'grid';
    
    // เริ่มระบบใหม่
    startTimer();
    renderQuestion();
  };

  btnSidebarResetQuiz.addEventListener('click', () => {
    if (confirm('คุณต้องการรีเซ็ตและเริ่มทำข้อสอบใหม่ทั้งหมดใช่หรือไม่?')) {
      resetQuiz();
    }
  });
  
  btnResultRestart.addEventListener('click', resetQuiz);

  // --- การบูทสแตรประบบเริ่มต้น (Initial Startup) ---
  initializeTheme();
  buildSidebarNav();
  startTimer();
  renderQuestion();
});
