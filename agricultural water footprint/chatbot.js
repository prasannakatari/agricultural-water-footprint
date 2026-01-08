// Additional chatbot functionality
document.addEventListener('DOMContentLoaded', function() {
    // Predefined quick questions
    const quickQuestions = [
        "How to save water in farming?",
        "Best irrigation method for rice?",
        "How much water does wheat need?",
        "What is drip irrigation?",
        "How to use this calculator?"
    ];
    
    // Add quick questions to chat
    setTimeout(() => {
        addQuickQuestions();
    }, 1500);
});

// Add quick question buttons
function addQuickQuestions() {
    const chatMessages = document.getElementById('chatMessages');
    const quickQuestionsDiv = document.createElement('div');
    quickQuestionsDiv.className = 'quick-questions';
    quickQuestionsDiv.innerHTML = `
        <p style="color: #666; font-size: 0.9rem; margin-bottom: 0.5rem;">Quick questions you can ask:</p>
        <div class="quick-question-buttons">
            ${quickQuestions.map(q => `<button class="quick-question-btn" onclick="askQuickQuestion('${q}')">${q}</button>`).join('')}
        </div>
    `;
    chatMessages.appendChild(quickQuestionsDiv);
    
    // Add styles for quick questions
    const style = document.createElement('style');
    style.textContent = `
        .quick-question-buttons {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            margin-top: 0.5rem;
        }
        
        .quick-question-btn {
            background: #f0f8ff;
            border: 1px solid #4CAF50;
            color: #2E8B57;
            padding: 0.5rem 1rem;
            border-radius: 15px;
            font-size: 0.85rem;
            cursor: pointer;
            text-align: left;
            transition: all 0.3s;
        }
        
        .quick-question-btn:hover {
            background: #4CAF50;
            color: white;
        }
    `;
    document.head.appendChild(style);
}

// Ask quick question
function askQuickQuestion(question) {
    document.getElementById('userInput').value = question;
    sendChatMessage();
}