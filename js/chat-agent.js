// --- Custom Cursor Logic ---
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => {
    cursor.classList.add('active');
});

document.addEventListener('mouseup', () => {
    cursor.classList.remove('active');
});

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .chat-toggle-btn, .skill-tags span');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
});


// --- Chat Agent Logic ---
const chatWidget = document.querySelector('.chat-widget');
const chatToggle = document.querySelector('.chat-toggle-btn');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatBox = document.getElementById('chat-box');

// Toggle Chat
chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('open');
    if (chatWidget.classList.contains('open')) {
        const icon = chatToggle.querySelector('i');
        icon.classList.remove('ph-chat-teardrop-text');
        icon.classList.add('ph-x');
        chatInput.focus();
    } else {
        const icon = chatToggle.querySelector('i');
        icon.classList.remove('ph-x');
        icon.classList.add('ph-chat-teardrop-text');
    }
});

// Knowledge Base (Mock RAG)
const knowledgeBase = {
    "intro": "I am an AI Assistant representing Souravsing Pardeshi. I can tell you about his work with LLMs, Python, and Agentic AI!",
    "skills": "Sourav specializes in **Generative AI (LLAMA 3.2)**, **RAG Pipelines**, **Python**, **Flask**, and **Vector Databases**. He also knows Java and React.",
    "experience": "He is currently a **Software Developer at Amdocs** (since 2022), where he reduced manual effort by 50% using AI automation pipelines.",
    "projects": "His flagship project is a **Data Gathering Agent** that interprets complex business logic. He also built a private RAG pipeline with Similarity Search.",
    "contact": "You can reach him at **souravsingp@gmail.com** or +91 7028895021.",
    "default": "I'm not sure about that, but I know Sourav is great at **Problem Solving** and **AI Architecture**. Try asking about his 'skills' or 'projects'!"
};

// Intent Matching
function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes('hello') || input.includes('hi')) return knowledgeBase.intro;
    if (input.includes('skill') || input.includes('tech') || input.includes('stack')) return knowledgeBase.skills;
    if (input.includes('experience') || input.includes('work') || input.includes('job') || input.includes('amdocs')) return knowledgeBase.experience;
    if (input.includes('project') || input.includes('agent') || input.includes('rag')) return knowledgeBase.projects;
    if (input.includes('contact') || input.includes('email') || input.includes('phone')) return knowledgeBase.contact;

    return knowledgeBase.default;
}

// Send Message Logic
function sendMessage() {
    const text = chatInput.value.trim();
    if (text === "") return;

    // User Message
    addMessage(text, 'user-message');
    chatInput.value = "";

    // Show Typing Indicator
    const typingId = showTyping();

    // Limit chat history
    chatBox.scrollTop = chatBox.scrollHeight;

    // Simulate Network Delay (Thinking)
    setTimeout(() => {
        removeTyping(typingId);
        const response = getBotResponse(text);
        addMessage(response, 'bot-message');
    }, 1500);
}

// Helper: Add Message to UI
function addMessage(text, className) {
    const div = document.createElement('div');
    div.classList.add('message', className);
    div.innerHTML = text; // Allow HTML for bolding
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Helper: Typing Indicator
function showTyping() {
    const id = 'typing-' + Date.now();
    const div = document.createElement('div');
    div.classList.add('message', 'bot-message', 'typing-dots');
    div.id = id;
    div.innerHTML = '<span></span><span></span><span></span>';
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    return id;
}

function removeTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});
