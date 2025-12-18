import React, { useState, useEffect } from 'react';

const questions = [
  {
    id: 1,
    type: 'multiple-choice',
    topic: 'Budget Planning',
    topicIcon: '💰',
    difficulty: 'easy',
    question: 'For a 2BHK interior in a Tier-2 city, what is a realistic budget range?',
    options: [
      { text: '₹50,000 - 1 lakh', points: 0, label: 'Too Low' },
      { text: '₹2 - 4 lakhs', points: 100, label: 'Realistic', correct: true },
      { text: '₹8 - 10 lakhs', points: 60, label: 'Premium' },
      { text: '₹15 - 20 lakhs', points: 40, label: 'Luxury' }
    ],
    tip: 'A realistic budget accounts for quality materials without overspending. Tier-2 cities offer 20-30% lower labor costs!'
  },
  {
    id: 2,
    type: 'multiple-select',
    topic: 'Budget Planning',
    topicIcon: '💰',
    difficulty: 'easy',
    question: 'Which costs should be included in your interior budget? (Select all that apply)',
    options: [
      { text: 'Material costs', points: 25, correct: true },
      { text: 'Labor/contractor charges', points: 25, correct: true },
      { text: '10-15% contingency buffer', points: 25, correct: true },
      { text: 'Site supervision/project management', points: 25, correct: true },
      { text: 'Property purchase price', points: 0, correct: false },
      { text: 'Furniture that you already own', points: 0, correct: false }
    ],
    tip: 'Always keep a 10-15% contingency buffer. Unexpected costs are guaranteed in interior projects!'
  },
  {
    id: 3,
    type: 'scenario',
    topic: 'Budget Planning',
    topicIcon: '💰',
    difficulty: 'medium',
    question: 'A contractor quotes ₹85,000 for your modular kitchen but doesn\'t mention plywood brand. What do you do?',
    options: [
      { text: 'Accept if total amount seems okay', points: 0 },
      { text: 'Ask for detailed material specifications and brands', points: 100, correct: true },
      { text: 'Negotiate down to ₹70,000 first', points: 40 },
      { text: 'Google average kitchen costs and decide', points: 60 }
    ],
    tip: 'Material specifications matter more than total price. A ₹50,000 difference in plywood quality affects durability by 10+ years!'
  },
  {
    id: 4,
    type: 'ranking',
    topic: 'Timeline Understanding',
    topicIcon: '📅',
    difficulty: 'medium',
    question: 'Arrange these interior work steps in correct order (drag to reorder)',
    items: [
      { id: 'a', text: 'Electrical & plumbing rough work', correctPosition: 0 },
      { id: 'b', text: 'False ceiling & wall partitions', correctPosition: 1 },
      { id: 'c', text: 'Flooring & tiling', correctPosition: 2 },
      { id: 'd', text: 'Painting walls', correctPosition: 3 },
      { id: 'e', text: 'Modular furniture installation', correctPosition: 4 }
    ],
    tip: 'Wrong sequence = costly rework! Painting before furniture prevents scratches and allows touch-ups.'
  },
  {
    id: 5,
    type: 'true-false',
    topic: 'Timeline Understanding',
    topicIcon: '📅',
    difficulty: 'easy',
    question: 'It\'s safe to start painting work during monsoon season in Kerala.',
    correctAnswer: false,
    explanation: 'Humidity prevents proper drying and can cause paint to peel within months.',
    tip: 'Best painting months in Kerala: December to March. Humidity should be below 85% for best results.'
  },
  {
    id: 6,
    type: 'slider',
    topic: 'Timeline Understanding',
    topicIcon: '📅',
    difficulty: 'medium',
    question: 'How long should a complete 3BHK interior typically take?',
    min: 1,
    max: 20,
    unit: 'weeks',
    scoring: [
      { range: [6, 10], points: 100, label: 'Optimal' },
      { range: [4, 5], points: 60, label: 'Tight but possible' },
      { range: [11, 12], points: 60, label: 'Acceptable' },
      { range: [1, 3], points: 20, label: 'Unrealistic' },
      { range: [13, 20], points: 20, label: 'Too long' }
    ],
    tip: '8-10 weeks is ideal. Rushing causes quality issues; dragging increases costs by 15-20%.'
  },
  {
    id: 7,
    type: 'image-choice',
    topic: 'Design Knowledge',
    topicIcon: '🎨',
    difficulty: 'medium',
    question: 'Which kitchen layout works best for a 10×8 ft space?',
    options: [
      { text: 'L-shaped kitchen', points: 100, correct: true, icon: '⌐' },
      { text: 'U-shaped kitchen', points: 40, icon: '⊐' },
      { text: 'Single wall kitchen', points: 60, icon: '▬' },
      { text: 'Island kitchen', points: 0, icon: '◻' }
    ],
    tip: 'L-shaped kitchens maximize corner space and provide efficient work triangle in compact areas.'
  },
  {
    id: 8,
    type: 'matching',
    topic: 'Design Knowledge',
    topicIcon: '🎨',
    difficulty: 'hard',
    question: 'Match each room with its recommended flooring type',
    pairs: [
      { left: 'Kitchen', right: 'Vitrified tiles (anti-skid)', leftId: 1, rightId: 'A' },
      { left: 'Bedroom', right: 'Wooden/laminate flooring', leftId: 2, rightId: 'B' },
      { left: 'Bathroom', right: 'Ceramic tiles (anti-skid)', leftId: 3, rightId: 'C' },
      { left: 'Living Room', right: 'Marble/granite', leftId: 4, rightId: 'D' }
    ],
    tip: 'Anti-skid flooring in wet areas prevents accidents. Wooden flooring adds warmth to bedrooms.'
  },
  {
    id: 9,
    type: 'dropdown',
    topic: 'Design Knowledge',
    topicIcon: '🎨',
    difficulty: 'easy',
    question: 'In interior terminology, "BOQ" stands for ______',
    options: [
      { text: 'Bill of Quantities', correct: true },
      { text: 'Best Offer Quotation', correct: false },
      { text: 'Budget Optimization Query', correct: false },
      { text: 'Basic Order Quote', correct: false }
    ],
    tip: 'Always ask for a detailed BOQ before signing any contract. It lists every item with quantities and rates.'
  },
  {
    id: 10,
    type: 'matrix',
    topic: 'Material Knowledge',
    topicIcon: '🪵',
    difficulty: 'medium',
    question: 'Rate your knowledge of these materials (1=No idea, 5=Expert)',
    rows: [
      { text: 'Marine Ply / BWR Ply', id: 'marine' },
      { text: 'Laminate finishes', id: 'laminate' },
      { text: 'Hardware & hinges', id: 'hardware' },
      { text: 'Granite vs Quartz', id: 'stone' }
    ],
    tip: 'Material knowledge helps you verify contractor quotes and avoid being overcharged.'
  },
  {
    id: 11,
    type: 'hotspot',
    topic: 'Material Knowledge',
    topicIcon: '🪵',
    difficulty: 'hard',
    question: 'Select all areas where BWR/Marine Ply should be used (water-resistant zones)',
    areas: [
      { name: 'Kitchen', correct: true, x: 20, y: 30 },
      { name: 'Bathroom', correct: true, x: 80, y: 30 },
      { name: 'Utility', correct: true, x: 20, y: 70 },
      { name: 'Balcony', correct: true, x: 80, y: 70 },
      { name: 'Bedroom', correct: false, x: 50, y: 30 },
      { name: 'Living Room', correct: false, x: 50, y: 70 }
    ],
    tip: 'BWR ply costs 40% more than MR grade but lasts 3x longer in humid areas. Save ₹50,000+ in replacements!'
  },
  {
    id: 12,
    type: 'yes-no',
    topic: 'Material Knowledge',
    topicIcon: '🪵',
    difficulty: 'hard',
    question: 'A contractor offers "18mm Marine Ply" at ₹45/sqft. This price suggests genuine material.',
    correctAnswer: false,
    explanation: 'Real Marine Ply costs ₹90-120/sqft. ₹45 indicates fake or low-grade material.',
    tip: 'Genuine BWR ply has ISI mark (IS:303). Always verify at the lumber yard before purchase.'
  },
  {
    id: 13,
    type: 'multiple-select',
    topic: 'Contractor Evaluation',
    topicIcon: '👷',
    difficulty: 'hard',
    question: 'Which items MUST be clearly mentioned in a contractor quotation? (Select all)',
    options: [
      { text: 'Material brand names and grades', points: 20, correct: true },
      { text: 'Quantities and measurements', points: 20, correct: true },
      { text: 'Labor cost breakdown', points: 20, correct: true },
      { text: 'Payment schedule milestones', points: 20, correct: true },
      { text: 'Project timeline with phases', points: 20, correct: true },
      { text: 'Contractor\'s personal mobile number', points: 0, correct: false },
      { text: 'Names of laborers', points: 0, correct: false }
    ],
    tip: 'A detailed quotation protects both parties. Vague quotes lead to disputes and hidden charges.'
  },
  {
    id: 14,
    type: 'likert',
    topic: 'Contractor Evaluation',
    topicIcon: '👷',
    difficulty: 'easy',
    question: 'How confident do you feel about spotting red flags in contractor behavior?',
    scale: [
      { label: 'Not at all', points: 0 },
      { label: 'Slightly', points: 25 },
      { label: 'Somewhat', points: 50 },
      { label: 'Quite', points: 75 },
      { label: 'Very confident', points: 100 }
    ],
    tip: 'Red flags: Asking for >50% advance, no written contract, reluctance to share references.'
  },
  {
    id: 15,
    type: 'short-answer',
    topic: 'Contractor Evaluation',
    topicIcon: '👷',
    difficulty: 'hard',
    question: 'What is the maximum advance payment percentage you should give a contractor?',
    acceptedAnswers: ['30%', '30', '30 percent', '40%', '40', '40 percent', 'one-third', '1/3', '30-40', '30-40%'],
    partialAnswers: ['50%', '50', 'half', '50 percent'],
    tip: 'Industry standard: 30% advance, 30% at mid-point, 30% on completion, 10% after defect liability period.'
  }
];

const topics = [
  { name: 'Budget Planning', icon: '💰', color: '#10B981' },
  { name: 'Timeline Understanding', icon: '📅', color: '#6366F1' },
  { name: 'Design Knowledge', icon: '🎨', color: '#F59E0B' },
  { name: 'Material Knowledge', icon: '🪵', color: '#8B5CF6' },
  { name: 'Contractor Evaluation', icon: '👷', color: '#EF4444' }
];

export default function KoloQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180);
  const [started, setStarted] = useState(false);
  const [showPhoneCapture, setShowPhoneCapture] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userName, setUserName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (started && !showResult && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, started, showResult]);

  const calculateScore = () => {
    let total = 0;
    Object.entries(answers).forEach(([qId, answer]) => {
      const question = questions.find(q => q.id === parseInt(qId));
      if (!question) return;

      switch (question.type) {
        case 'multiple-choice':
        case 'scenario':
        case 'image-choice':
          const selectedOpt = question.options.find(o => o.text === answer);
          total += selectedOpt?.points || 0;
          break;
        case 'multiple-select':
          if (Array.isArray(answer)) {
            answer.forEach(a => {
              const opt = question.options.find(o => o.text === a);
              if (opt?.correct) total += opt.points;
            });
          }
          break;
        case 'true-false':
        case 'yes-no':
          total += answer === question.correctAnswer ? 100 : 0;
          break;
        case 'slider':
          const val = parseInt(answer);
          const scoring = question.scoring.find(s => val >= s.range[0] && val <= s.range[1]);
          total += scoring?.points || 0;
          break;
        case 'ranking':
          if (Array.isArray(answer)) {
            answer.forEach((item, idx) => {
              const original = question.items.find(i => i.id === item);
              if (original?.correctPosition === idx) total += 20;
            });
          }
          break;
        case 'matching':
          if (typeof answer === 'object') {
            Object.entries(answer).forEach(([leftId, rightId]) => {
              const pair = question.pairs.find(p => p.leftId === parseInt(leftId));
              if (pair?.rightId === rightId) total += 25;
            });
          }
          break;
        case 'dropdown':
          const dropOpt = question.options.find(o => o.text === answer);
          total += dropOpt?.correct ? 100 : 0;
          break;
        case 'matrix':
          if (typeof answer === 'object') {
            Object.values(answer).forEach(rating => {
              total += rating * 5;
            });
          }
          break;
        case 'hotspot':
          if (Array.isArray(answer)) {
            answer.forEach(a => {
              const area = question.areas.find(ar => ar.name === a);
              if (area?.correct) total += 25;
            });
          }
          break;
        case 'likert':
          const likertOpt = question.scale.find(s => s.label === answer);
          total += likertOpt?.points || 0;
          break;
        case 'short-answer':
          const normalizedAnswer = answer?.toLowerCase().trim();
          if (question.acceptedAnswers.some(a => normalizedAnswer?.includes(a.toLowerCase()))) {
            total += 100;
          } else if (question.partialAnswers?.some(a => normalizedAnswer?.includes(a.toLowerCase()))) {
            total += 50;
          }
          break;
      }
    });
    return total;
  };

  const maxScore = 1500;
  const score = calculateScore();
  const percentage = Math.round((score / maxScore) * 100);

  const handleAnswer = (answer) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: answer });
    setShowTip(true);
  };

  const nextQuestion = () => {
    setIsTransitioning(true);
    setShowTip(false);
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowPhoneCapture(true);
      }
      setIsTransitioning(false);
    }, 300);
  };

  const sendEmailNotification = async (name, phone, score, percentage, readinessLevel) => {
    // Using Web3Forms - Free email API (get your key at web3forms.com)
    const formData = {
      access_key: 'YOUR_WEB3FORMS_KEY', // Get free key at https://web3forms.com
      to: 'jery@koloapp.in',
      subject: `🏠 New Kolo Quiz Lead: ${name || 'Anonymous'} - ${readinessLevel}`,
      from_name: 'Kolo Interior Quiz',
      message: `
New lead from Kolo Interior Readiness Quiz!

📋 LEAD DETAILS
━━━━━━━━━━━━━━━━━━━━━
Name: ${name || 'Not provided'}
Phone: +91 ${phone}
━━━━━━━━━━━━━━━━━━━━━

📊 QUIZ RESULTS
━━━━━━━━━━━━━━━━━━━━━
Score: ${score} / 1500 points
Percentage: ${percentage}%
Readiness Level: ${readinessLevel}
━━━━━━━━━━━━━━━━━━━━━

⏰ Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

This lead completed the interior readiness assessment and is interested in learning more about their home interior project.
      `.trim()
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.success) {
        console.log('Email sent successfully to jery@koloapp.in');
        return true;
      }
    } catch (error) {
      console.error('Email sending failed:', error);
    }
    
    // Fallback: Log to console (for testing)
    console.log('Lead captured (email not configured):', formData);
    return true;
  };

  const handlePhoneSubmit = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      alert('Please enter a valid phone number');
      return;
    }
    
    setIsSubmitting(true);
    
    const readiness = getReadinessLevel();
    await sendEmailNotification(
      userName || 'Anonymous',
      phoneNumber,
      score,
      percentage,
      readiness.level
    );
    
    setSubmitted(true);
    setIsSubmitting(false);
    setShowPhoneCapture(false);
    setShowResult(true);
  };

  const skipPhoneCapture = () => {
    setShowPhoneCapture(false);
    setShowResult(true);
  };

  const getReadinessLevel = () => {
    if (percentage >= 80) return { level: 'Expert Ready', color: '#10B981', emoji: '🏆' };
    if (percentage >= 60) return { level: 'Well Prepared', color: '#6366F1', emoji: '✨' };
    if (percentage >= 40) return { level: 'Getting There', color: '#F59E0B', emoji: '📚' };
    return { level: 'Needs Preparation', color: '#EF4444', emoji: '🎯' };
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const q = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (!started) {
    return (
      <div style={styles.container}>
        <div style={styles.startScreen}>
          <div style={styles.logoContainer}>
            <div style={styles.logo}>K</div>
            <h1 style={styles.brandName}>KOLO</h1>
          </div>
          <h2 style={styles.startTitle}>Interior Readiness Assessment</h2>
          <p style={styles.startSubtitle}>
            Discover how prepared you are for your dream home interior project
          </p>
          <div style={styles.startFeatures}>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>⏱️</span>
              <span>3 Minutes</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>📝</span>
              <span>15 Questions</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>🎯</span>
              <span>5 Topics</span>
            </div>
          </div>
          <div style={styles.topicPreview}>
            {topics.map((topic, i) => (
              <div key={i} style={{ ...styles.topicChip, backgroundColor: `${topic.color}15`, borderColor: topic.color }}>
                <span>{topic.icon}</span>
                <span style={{ color: topic.color }}>{topic.name}</span>
              </div>
            ))}
          </div>
          <button style={styles.startButton} onClick={() => setStarted(true)}>
            Start Assessment
            <span style={styles.buttonArrow}>→</span>
          </button>
        </div>
      </div>
    );
  }

  if (showPhoneCapture) {
    const readiness = getReadinessLevel();
    return (
      <div style={styles.container}>
        <div style={styles.phoneCaptureScreen}>
          <div style={styles.phoneCaptureCard}>
            <span style={styles.resultEmoji}>{readiness.emoji}</span>
            <h2 style={styles.phoneCaptureTitle}>Great job completing the quiz!</h2>
            <p style={styles.phoneCaptureSubtitle}>
              Enter your details to see your personalized results and get expert guidance for your interior project.
            </p>
            
            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Your Name</label>
              <input
                type="text"
                style={styles.phoneInput}
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Phone Number *</label>
              <div style={styles.phoneInputContainer}>
                <span style={styles.phonePrefix}>+91</span>
                <input
                  type="tel"
                  style={styles.phoneInputField}
                  placeholder="Enter 10-digit number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  maxLength={10}
                />
              </div>
            </div>
            
            <button
              style={{
                ...styles.submitPhoneButton,
                opacity: isSubmitting ? 0.7 : 1
              }}
              onClick={handlePhoneSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'See My Results'}
              {!isSubmitting && <span style={styles.buttonArrow}>→</span>}
            </button>
            
            <button style={styles.skipButton} onClick={skipPhoneCapture}>
              Skip for now
            </button>
            
            <p style={styles.privacyNote}>
              🔒 Your information is secure and will only be used to help you with your interior project.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const readiness = getReadinessLevel();
    const topicScores = topics.map(topic => {
      const topicQuestions = questions.filter(q => q.topic === topic.name);
      let topicScore = 0;
      let topicMax = topicQuestions.length * 100;
      topicQuestions.forEach(q => {
        const answer = answers[q.id];
        if (answer !== undefined) {
          if (q.type === 'multiple-choice' || q.type === 'scenario' || q.type === 'image-choice') {
            const opt = q.options.find(o => o.text === answer);
            topicScore += opt?.points || 0;
          } else if (q.type === 'true-false' || q.type === 'yes-no') {
            topicScore += answer === q.correctAnswer ? 100 : 0;
          } else {
            topicScore += 50;
          }
        }
      });
      return { ...topic, score: Math.round((topicScore / topicMax) * 100) };
    });

    return (
      <div style={styles.container}>
        <div style={styles.resultScreen}>
          <div style={styles.resultHeader}>
            <span style={styles.resultEmoji}>{readiness.emoji}</span>
            <h1 style={{ ...styles.resultLevel, color: readiness.color }}>{readiness.level}</h1>
            <div style={styles.scoreCircle}>
              <svg viewBox="0 0 100 100" style={styles.scoreSvg}>
                <circle cx="50" cy="50" r="45" fill="none" stroke="#1E293B" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="45" fill="none"
                  stroke={readiness.color}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percentage * 2.83} 283`}
                  transform="rotate(-90 50 50)"
                  style={{ transition: 'stroke-dasharray 1s ease-out' }}
                />
              </svg>
              <div style={styles.scoreText}>
                <span style={styles.scoreNumber}>{percentage}</span>
                <span style={styles.scorePercent}>%</span>
              </div>
            </div>
            <p style={styles.resultSubtitle}>
              You scored {score} out of {maxScore} points
            </p>
          </div>

          <div style={styles.topicBreakdown}>
            <h3 style={styles.breakdownTitle}>Performance by Topic</h3>
            {topicScores.map((topic, i) => (
              <div key={i} style={styles.topicRow}>
                <div style={styles.topicInfo}>
                  <span style={styles.topicEmoji}>{topic.icon}</span>
                  <span style={styles.topicName}>{topic.name}</span>
                </div>
                <div style={styles.topicBarContainer}>
                  <div style={{ ...styles.topicBar, width: `${topic.score}%`, backgroundColor: topic.color }} />
                </div>
                <span style={{ ...styles.topicScore, color: topic.color }}>{topic.score}%</span>
              </div>
            ))}
          </div>

          <div style={styles.ctaSection}>
            <h3 style={styles.ctaTitle}>Ready to start your interior journey?</h3>
            <button style={styles.ctaButton}>
              Connect with Experts
            </button>
            <button style={styles.retakeButton} onClick={() => {
              setCurrentQuestion(0);
              setAnswers({});
              setShowResult(false);
              setTimeLeft(180);
            }}>
              Retake Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
          </div>
          <span style={styles.progressText}>{currentQuestion + 1} / {questions.length}</span>
        </div>
        <div style={styles.timer}>
          <span style={styles.timerIcon}>⏱️</span>
          <span style={{ color: timeLeft < 30 ? '#EF4444' : '#94A3B8' }}>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div style={{ ...styles.questionCard, opacity: isTransitioning ? 0 : 1 }}>
        <div style={styles.topicBadge}>
          <span>{q.topicIcon}</span>
          <span>{q.topic}</span>
          <span style={{ ...styles.difficultyBadge, backgroundColor: q.difficulty === 'easy' ? '#10B98120' : q.difficulty === 'medium' ? '#F59E0B20' : '#EF444420', color: q.difficulty === 'easy' ? '#10B981' : q.difficulty === 'medium' ? '#F59E0B' : '#EF4444' }}>
            {q.difficulty}
          </span>
        </div>

        <h2 style={styles.questionText}>{q.question}</h2>

        <div style={styles.optionsContainer}>
          {renderQuestion(q, answers[q.id], handleAnswer)}
        </div>

        {showTip && (
          <div style={styles.tipContainer}>
            <div style={styles.tipHeader}>
              <span style={styles.tipIcon}>💡</span>
              <span style={styles.tipTitle}>Pro Tip</span>
            </div>
            <p style={styles.tipText}>{q.tip}</p>
          </div>
        )}
      </div>

      <div style={styles.footer}>
        <button
          style={{ ...styles.nextButton, opacity: answers[q.id] !== undefined ? 1 : 0.5 }}
          onClick={nextQuestion}
          disabled={answers[q.id] === undefined}
        >
          {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'}
          <span style={styles.buttonArrow}>→</span>
        </button>
      </div>
    </div>
  );
}

function renderQuestion(q, answer, onAnswer) {
  switch (q.type) {
    case 'multiple-choice':
    case 'scenario':
      return (
        <div style={styles.optionsList}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              style={{
                ...styles.optionButton,
                ...(answer === opt.text ? styles.optionSelected : {}),
                ...(answer && opt.correct ? styles.optionCorrect : {}),
                ...(answer === opt.text && !opt.correct ? styles.optionWrong : {})
              }}
              onClick={() => !answer && onAnswer(opt.text)}
            >
              <span style={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
              <span style={styles.optionText}>{opt.text}</span>
              {opt.label && <span style={styles.optionLabel}>{opt.label}</span>}
            </button>
          ))}
        </div>
      );

    case 'multiple-select':
      const selected = answer || [];
      return (
        <div style={styles.optionsList}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              style={{
                ...styles.checkboxOption,
                ...(selected.includes(opt.text) ? styles.checkboxSelected : {})
              }}
              onClick={() => {
                const newSelected = selected.includes(opt.text)
                  ? selected.filter(s => s !== opt.text)
                  : [...selected, opt.text];
                onAnswer(newSelected);
              }}
            >
              <span style={{
                ...styles.checkbox,
                ...(selected.includes(opt.text) ? styles.checkboxChecked : {})
              }}>
                {selected.includes(opt.text) && '✓'}
              </span>
              <span>{opt.text}</span>
            </button>
          ))}
          <button style={styles.confirmButton} onClick={() => onAnswer(selected)}>
            Confirm Selection
          </button>
        </div>
      );

    case 'true-false':
    case 'yes-no':
      const labels = q.type === 'true-false' ? ['True', 'False'] : ['Yes', 'No'];
      return (
        <div style={styles.binaryOptions}>
          {[true, false].map((val, i) => (
            <button
              key={i}
              style={{
                ...styles.binaryButton,
                ...(answer === val ? styles.binarySelected : {}),
                ...(answer !== undefined && val === q.correctAnswer ? styles.binaryCorrect : {}),
                ...(answer === val && val !== q.correctAnswer ? styles.binaryWrong : {})
              }}
              onClick={() => answer === undefined && onAnswer(val)}
            >
              {labels[i]}
            </button>
          ))}
        </div>
      );

    case 'slider':
      const sliderVal = answer || q.min;
      return (
        <div style={styles.sliderContainer}>
          <input
            type="range"
            min={q.min}
            max={q.max}
            value={sliderVal}
            onChange={(e) => onAnswer(e.target.value)}
            style={styles.slider}
          />
          <div style={styles.sliderValue}>
            <span style={styles.sliderNumber}>{sliderVal}</span>
            <span style={styles.sliderUnit}>{q.unit}</span>
          </div>
          <div style={styles.sliderLabels}>
            <span>{q.min} {q.unit}</span>
            <span>{q.max} {q.unit}</span>
          </div>
        </div>
      );

    case 'ranking':
      const items = answer || q.items.map(i => i.id);
      return (
        <div style={styles.rankingContainer}>
          {items.map((itemId, idx) => {
            const item = q.items.find(i => i.id === itemId);
            return (
              <div key={itemId} style={styles.rankingItem}>
                <span style={styles.rankNumber}>{idx + 1}</span>
                <span style={styles.rankText}>{item?.text}</span>
                <div style={styles.rankButtons}>
                  <button
                    style={styles.rankArrow}
                    disabled={idx === 0}
                    onClick={() => {
                      const newItems = [...items];
                      [newItems[idx - 1], newItems[idx]] = [newItems[idx], newItems[idx - 1]];
                      onAnswer(newItems);
                    }}
                  >↑</button>
                  <button
                    style={styles.rankArrow}
                    disabled={idx === items.length - 1}
                    onClick={() => {
                      const newItems = [...items];
                      [newItems[idx], newItems[idx + 1]] = [newItems[idx + 1], newItems[idx]];
                      onAnswer(newItems);
                    }}
                  >↓</button>
                </div>
              </div>
            );
          })}
        </div>
      );

    case 'image-choice':
      return (
        <div style={styles.imageGrid}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              style={{
                ...styles.imageOption,
                ...(answer === opt.text ? styles.imageSelected : {}),
                ...(answer && opt.correct ? styles.imageCorrect : {}),
                ...(answer === opt.text && !opt.correct ? styles.imageWrong : {})
              }}
              onClick={() => !answer && onAnswer(opt.text)}
            >
              <div style={styles.imageIcon}>{opt.icon}</div>
              <span style={styles.imageLabel}>{opt.text}</span>
            </button>
          ))}
        </div>
      );

    case 'matching':
      const matches = answer || {};
      return (
        <div style={styles.matchingContainer}>
          {q.pairs.map((pair, i) => (
            <div key={i} style={styles.matchRow}>
              <div style={styles.matchLeft}>{pair.left}</div>
              <span style={styles.matchArrow}>→</span>
              <select
                style={styles.matchSelect}
                value={matches[pair.leftId] || ''}
                onChange={(e) => onAnswer({ ...matches, [pair.leftId]: e.target.value })}
              >
                <option value="">Select...</option>
                {q.pairs.map((p, j) => (
                  <option key={j} value={p.rightId}>{p.right}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      );

    case 'dropdown':
      return (
        <div style={styles.dropdownContainer}>
          <select
            style={styles.dropdown}
            value={answer || ''}
            onChange={(e) => onAnswer(e.target.value)}
          >
            <option value="">Select your answer...</option>
            {q.options.map((opt, i) => (
              <option key={i} value={opt.text}>{opt.text}</option>
            ))}
          </select>
        </div>
      );

    case 'matrix':
      const ratings = answer || {};
      return (
        <div style={styles.matrixContainer}>
          <div style={styles.matrixHeader}>
            <div style={styles.matrixLabel}></div>
            {[1, 2, 3, 4, 5].map(n => (
              <div key={n} style={styles.matrixRating}>{n}</div>
            ))}
          </div>
          {q.rows.map((row, i) => (
            <div key={i} style={styles.matrixRow}>
              <div style={styles.matrixLabel}>{row.text}</div>
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  style={{
                    ...styles.matrixCell,
                    ...(ratings[row.id] === n ? styles.matrixSelected : {})
                  }}
                  onClick={() => onAnswer({ ...ratings, [row.id]: n })}
                >
                  {ratings[row.id] === n ? '●' : '○'}
                </button>
              ))}
            </div>
          ))}
        </div>
      );

    case 'hotspot':
      const selectedAreas = answer || [];
      return (
        <div style={styles.hotspotContainer}>
          <div style={styles.floorPlan}>
            {q.areas.map((area, i) => (
              <button
                key={i}
                style={{
                  ...styles.hotspotArea,
                  left: `${area.x}%`,
                  top: `${area.y}%`,
                  ...(selectedAreas.includes(area.name) ? styles.hotspotSelected : {})
                }}
                onClick={() => {
                  const newSelected = selectedAreas.includes(area.name)
                    ? selectedAreas.filter(a => a !== area.name)
                    : [...selectedAreas, area.name];
                  onAnswer(newSelected);
                }}
              >
                {area.name}
              </button>
            ))}
          </div>
          <p style={styles.hotspotHint}>Click on rooms that need water-resistant plywood</p>
        </div>
      );

    case 'likert':
      return (
        <div style={styles.likertContainer}>
          {q.scale.map((opt, i) => (
            <button
              key={i}
              style={{
                ...styles.likertOption,
                ...(answer === opt.label ? styles.likertSelected : {})
              }}
              onClick={() => onAnswer(opt.label)}
            >
              <span style={styles.likertDot}>{answer === opt.label ? '●' : '○'}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      );

    case 'short-answer':
      return (
        <div style={styles.shortAnswerContainer}>
          <input
            type="text"
            style={styles.shortAnswerInput}
            placeholder="Type your answer..."
            value={answer || ''}
            onChange={(e) => onAnswer(e.target.value)}
          />
          <p style={styles.shortAnswerHint}>Enter a percentage (e.g., 30% or 30)</p>
        </div>
      );

    default:
      return null;
  }
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
    fontFamily: '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#F8FAFC',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
  },
  startScreen: {
    maxWidth: '480px',
    width: '100%',
    textAlign: 'center',
    padding: '40px 20px',
    animation: 'fadeIn 0.6s ease-out',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '40px',
  },
  logo: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: '700',
    color: '#fff',
    boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)',
  },
  brandName: {
    fontSize: '32px',
    fontWeight: '700',
    letterSpacing: '4px',
    background: 'linear-gradient(135deg, #F8FAFC 0%, #94A3B8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  startTitle: {
    fontSize: '28px',
    fontWeight: '600',
    marginBottom: '12px',
    lineHeight: '1.3',
  },
  startSubtitle: {
    fontSize: '16px',
    color: '#94A3B8',
    marginBottom: '32px',
    lineHeight: '1.5',
  },
  startFeatures: {
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    marginBottom: '32px',
  },
  featureItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    color: '#94A3B8',
    fontSize: '14px',
  },
  featureIcon: {
    fontSize: '24px',
  },
  topicPreview: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '40px',
  },
  topicChip: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500',
    border: '1px solid',
  },
  startButton: {
    width: '100%',
    padding: '18px 32px',
    fontSize: '18px',
    fontWeight: '600',
    color: '#fff',
    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  buttonArrow: {
    fontSize: '20px',
    transition: 'transform 0.2s',
  },
  header: {
    width: '100%',
    maxWidth: '600px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  progressContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  progressBar: {
    flex: 1,
    height: '8px',
    backgroundColor: '#1E293B',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #6366F1, #8B5CF6)',
    borderRadius: '4px',
    transition: 'width 0.3s ease-out',
  },
  progressText: {
    fontSize: '14px',
    color: '#94A3B8',
    fontWeight: '500',
  },
  timer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '16px',
    fontWeight: '600',
    padding: '8px 16px',
    backgroundColor: '#1E293B',
    borderRadius: '12px',
  },
  timerIcon: {
    fontSize: '16px',
  },
  questionCard: {
    width: '100%',
    maxWidth: '600px',
    backgroundColor: '#1E293B',
    borderRadius: '24px',
    padding: '32px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
    transition: 'opacity 0.3s ease-out',
  },
  topicBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    backgroundColor: '#0F172A',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#94A3B8',
    marginBottom: '20px',
  },
  difficultyBadge: {
    padding: '4px 10px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  questionText: {
    fontSize: '22px',
    fontWeight: '600',
    lineHeight: '1.4',
    marginBottom: '28px',
  },
  optionsContainer: {
    marginBottom: '24px',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 20px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    textAlign: 'left',
    color: '#F8FAFC',
    fontSize: '16px',
  },
  optionSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#6366F120',
  },
  optionCorrect: {
    borderColor: '#10B981',
    backgroundColor: '#10B98120',
  },
  optionWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#EF444420',
  },
  optionLetter: {
    width: '32px',
    height: '32px',
    borderRadius: '10px',
    backgroundColor: '#334155',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '14px',
  },
  optionText: {
    flex: 1,
  },
  optionLabel: {
    fontSize: '12px',
    padding: '4px 10px',
    backgroundColor: '#33415580',
    borderRadius: '8px',
    color: '#94A3B8',
  },
  checkboxOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 18px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '14px',
    cursor: 'pointer',
    color: '#F8FAFC',
    fontSize: '15px',
    transition: 'all 0.2s',
  },
  checkboxSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#6366F120',
  },
  checkbox: {
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    border: '2px solid #334155',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '700',
  },
  checkboxChecked: {
    backgroundColor: '#6366F1',
    borderColor: '#6366F1',
    color: '#fff',
  },
  confirmButton: {
    marginTop: '16px',
    padding: '14px 24px',
    backgroundColor: '#6366F1',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  binaryOptions: {
    display: 'flex',
    gap: '16px',
  },
  binaryButton: {
    flex: 1,
    padding: '24px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '16px',
    cursor: 'pointer',
    color: '#F8FAFC',
    fontSize: '18px',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  binarySelected: {
    borderColor: '#6366F1',
    backgroundColor: '#6366F120',
  },
  binaryCorrect: {
    borderColor: '#10B981',
    backgroundColor: '#10B98120',
  },
  binaryWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#EF444420',
  },
  sliderContainer: {
    padding: '20px 0',
  },
  slider: {
    width: '100%',
    height: '8px',
    borderRadius: '4px',
    appearance: 'none',
    backgroundColor: '#334155',
    outline: 'none',
    cursor: 'pointer',
  },
  sliderValue: {
    textAlign: 'center',
    marginTop: '20px',
  },
  sliderNumber: {
    fontSize: '48px',
    fontWeight: '700',
    color: '#6366F1',
  },
  sliderUnit: {
    fontSize: '20px',
    color: '#94A3B8',
    marginLeft: '8px',
  },
  sliderLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '8px',
    fontSize: '14px',
    color: '#64748B',
  },
  rankingContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  rankingItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 18px',
    backgroundColor: '#0F172A',
    borderRadius: '14px',
    border: '2px solid #334155',
  },
  rankNumber: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    backgroundColor: '#6366F1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '14px',
  },
  rankText: {
    flex: 1,
    fontSize: '15px',
  },
  rankButtons: {
    display: 'flex',
    gap: '6px',
  },
  rankArrow: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#334155',
    border: 'none',
    color: '#F8FAFC',
    cursor: 'pointer',
    fontSize: '16px',
  },
  imageGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
  },
  imageOption: {
    padding: '24px 16px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '16px',
    cursor: 'pointer',
    color: '#F8FAFC',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.2s',
  },
  imageSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#6366F120',
  },
  imageCorrect: {
    borderColor: '#10B981',
    backgroundColor: '#10B98120',
  },
  imageWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#EF444420',
  },
  imageIcon: {
    fontSize: '48px',
  },
  imageLabel: {
    fontSize: '14px',
    fontWeight: '500',
    textAlign: 'center',
  },
  matchingContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  matchRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  matchLeft: {
    flex: 1,
    padding: '14px 18px',
    backgroundColor: '#0F172A',
    borderRadius: '12px',
    fontSize: '15px',
    border: '2px solid #334155',
  },
  matchArrow: {
    color: '#64748B',
    fontSize: '20px',
  },
  matchSelect: {
    flex: 1,
    padding: '14px 18px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '12px',
    color: '#F8FAFC',
    fontSize: '15px',
    cursor: 'pointer',
  },
  dropdownContainer: {
    padding: '8px 0',
  },
  dropdown: {
    width: '100%',
    padding: '18px 20px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '14px',
    color: '#F8FAFC',
    fontSize: '16px',
    cursor: 'pointer',
  },
  matrixContainer: {
    overflowX: 'auto',
  },
  matrixHeader: {
    display: 'flex',
    marginBottom: '8px',
  },
  matrixLabel: {
    flex: 2,
    fontSize: '14px',
    color: '#94A3B8',
    padding: '8px',
  },
  matrixRating: {
    flex: 1,
    textAlign: 'center',
    fontSize: '14px',
    color: '#64748B',
    padding: '8px',
  },
  matrixRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid #334155',
  },
  matrixCell: {
    flex: 1,
    background: 'none',
    border: 'none',
    color: '#64748B',
    fontSize: '24px',
    cursor: 'pointer',
    padding: '8px',
  },
  matrixSelected: {
    color: '#6366F1',
  },
  hotspotContainer: {
    textAlign: 'center',
  },
  floorPlan: {
    position: 'relative',
    width: '100%',
    height: '240px',
    backgroundColor: '#0F172A',
    borderRadius: '16px',
    border: '2px solid #334155',
  },
  hotspotArea: {
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    padding: '12px 18px',
    backgroundColor: '#334155',
    border: '2px solid #475569',
    borderRadius: '10px',
    color: '#F8FAFC',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  hotspotSelected: {
    backgroundColor: '#6366F1',
    borderColor: '#6366F1',
  },
  hotspotHint: {
    marginTop: '16px',
    fontSize: '14px',
    color: '#64748B',
  },
  likertContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  likertOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '16px 20px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '14px',
    cursor: 'pointer',
    color: '#F8FAFC',
    fontSize: '15px',
    transition: 'all 0.2s',
  },
  likertSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#6366F120',
  },
  likertDot: {
    color: '#6366F1',
    fontSize: '18px',
  },
  shortAnswerContainer: {
    padding: '8px 0',
  },
  shortAnswerInput: {
    width: '100%',
    padding: '18px 20px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '14px',
    color: '#F8FAFC',
    fontSize: '18px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  shortAnswerHint: {
    marginTop: '12px',
    fontSize: '14px',
    color: '#64748B',
  },
  tipContainer: {
    padding: '20px',
    backgroundColor: '#10B98115',
    borderRadius: '16px',
    border: '1px solid #10B98140',
  },
  tipHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
  },
  tipIcon: {
    fontSize: '20px',
  },
  tipTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#10B981',
  },
  tipText: {
    fontSize: '14px',
    color: '#94A3B8',
    lineHeight: '1.6',
  },
  footer: {
    width: '100%',
    maxWidth: '600px',
    marginTop: '24px',
  },
  nextButton: {
    width: '100%',
    padding: '18px 32px',
    fontSize: '17px',
    fontWeight: '600',
    color: '#fff',
    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    transition: 'all 0.2s',
  },
  resultScreen: {
    maxWidth: '520px',
    width: '100%',
    textAlign: 'center',
    padding: '32px 20px',
  },
  resultHeader: {
    marginBottom: '40px',
  },
  resultEmoji: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '16px',
  },
  resultLevel: {
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '24px',
  },
  scoreCircle: {
    position: 'relative',
    width: '180px',
    height: '180px',
    margin: '0 auto 20px',
  },
  scoreSvg: {
    width: '100%',
    height: '100%',
  },
  scoreText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    display: 'flex',
    alignItems: 'baseline',
  },
  scoreNumber: {
    fontSize: '52px',
    fontWeight: '700',
  },
  scorePercent: {
    fontSize: '24px',
    color: '#94A3B8',
  },
  resultSubtitle: {
    fontSize: '16px',
    color: '#94A3B8',
  },
  topicBreakdown: {
    backgroundColor: '#1E293B',
    borderRadius: '20px',
    padding: '24px',
    marginBottom: '32px',
  },
  breakdownTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '20px',
    textAlign: 'left',
  },
  topicRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  topicInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '160px',
  },
  topicEmoji: {
    fontSize: '20px',
  },
  topicName: {
    fontSize: '14px',
    color: '#94A3B8',
    textAlign: 'left',
  },
  topicBarContainer: {
    flex: 1,
    height: '8px',
    backgroundColor: '#0F172A',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  topicBar: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.8s ease-out',
  },
  topicScore: {
    width: '45px',
    fontSize: '14px',
    fontWeight: '600',
    textAlign: 'right',
  },
  ctaSection: {
    padding: '24px 0',
  },
  ctaTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '20px',
  },
  ctaButton: {
    width: '100%',
    padding: '18px 32px',
    fontSize: '17px',
    fontWeight: '600',
    color: '#fff',
    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    marginBottom: '12px',
    boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)',
  },
  retakeButton: {
    width: '100%',
    padding: '16px 32px',
    fontSize: '16px',
    fontWeight: '600',
    color: '#94A3B8',
    backgroundColor: 'transparent',
    border: '2px solid #334155',
    borderRadius: '16px',
    cursor: 'pointer',
  },
  phoneCaptureScreen: {
    maxWidth: '480px',
    width: '100%',
    padding: '20px',
  },
  phoneCaptureCard: {
    backgroundColor: '#1E293B',
    borderRadius: '24px',
    padding: '40px 32px',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
  },
  phoneCaptureTitle: {
    fontSize: '24px',
    fontWeight: '700',
    marginBottom: '12px',
    marginTop: '16px',
  },
  phoneCaptureSubtitle: {
    fontSize: '15px',
    color: '#94A3B8',
    lineHeight: '1.6',
    marginBottom: '32px',
  },
  inputGroup: {
    marginBottom: '20px',
    textAlign: 'left',
  },
  inputLabel: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: '8px',
  },
  phoneInput: {
    width: '100%',
    padding: '16px 20px',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '14px',
    color: '#F8FAFC',
    fontSize: '16px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  },
  phoneInputContainer: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    border: '2px solid #334155',
    borderRadius: '14px',
    overflow: 'hidden',
  },
  phonePrefix: {
    padding: '16px',
    backgroundColor: '#334155',
    color: '#94A3B8',
    fontWeight: '600',
    fontSize: '16px',
  },
  phoneInputField: {
    flex: 1,
    padding: '16px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#F8FAFC',
    fontSize: '16px',
    outline: 'none',
  },
  submitPhoneButton: {
    width: '100%',
    padding: '18px 32px',
    fontSize: '17px',
    fontWeight: '600',
    color: '#fff',
    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '24px',
    boxShadow: '0 8px 32px rgba(16, 185, 129, 0.4)',
    transition: 'all 0.2s',
  },
  skipButton: {
    width: '100%',
    padding: '14px',
    fontSize: '15px',
    fontWeight: '500',
    color: '#64748B',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    marginTop: '12px',
  },
  privacyNote: {
    fontSize: '13px',
    color: '#64748B',
    marginTop: '24px',
    lineHeight: '1.5',
  },
};
