// Track the active institution
let currentBoard = "ZIMSEC";

// Update UI text when a student changes their exam board
function updateBoardContext() {
    const boardSelect = document.getElementById("boardSelect");
    currentBoard = boardSelect.value;

    // Update Header and Profile displays
    document.getElementById("headerTitle").innerText = `AI Chat Tutor (${currentBoard})`;
    document.getElementById("currentBoardDisplay").innerText = `${currentBoard} Syllabus`;

    // Clear previous chat and send a fresh, contextual welcome message
    const chatBox = document.getElementById("chatBox");
    chatBox.innerHTML = "";

    const welcomeDiv = document.createElement("div");
    welcomeDiv.className = "message ai-message";
    welcomeDiv.innerHTML = `<div class="msg-bubble">I have swapped over to the <strong>${currentBoard}</strong> database. Ask me specific questions about your syllabus units or structural essay setups!</div>`;
    chatBox.appendChild(welcomeDiv);
}

function sendMessage() {
    const inputField = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");
    const userText = inputField.value.trim();

    if (userText === "") return;

    // Append User Message
    const userMessageDiv = document.createElement("div");
    userMessageDiv.className = "message user-message";
    userMessageDiv.innerHTML = `<div class="msg-bubble">${userText}</div>`;
    chatBox.appendChild(userMessageDiv);

    inputField.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Trigger AI response simulation based on the specific exam board
    setTimeout(() => {
        const aiMessageDiv = document.createElement("div");
        aiMessageDiv.className = "message ai-message";
        
        const aiResponse = getBoardSpecificResponse(userText, currentBoard);
        
        aiMessageDiv.innerHTML = `<div class="msg-bubble">${aiResponse}</div>`;
        chatBox.appendChild(aiMessageDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

// Simulated Board Knowledge Base
function getBoardSpecificResponse(query, board) {
    const lowerQuery = query.toLowerCase();

    // 1. ZIMSEC Dynamic Responses
    if (board === "ZIMSEC") {
        if (lowerQuery.includes("history")) {
            return "<strong>ZIMSEC History (Heritage Studies):</strong> For essays on the Second Chimurenga or Great Zimbabwe, remember to outline your points with clear causes, impacts, and a balanced evaluation to maximize your marks in Section A.";
        } else if (lowerQuery.includes("quiz") || lowerQuery.includes("exam")) {
            return "<strong>ZIMSEC Practice Question:</strong><br>Which dynamic factors led to the decline of the Mutapa State? (Hint: Think about internal power struggles and foreign interference. Reply with your ideas!)";
        }
        return `I'm analyzing your question through the lens of the <strong>ZIMSEC Syllabus</strong> guidelines. Let's make sure this aligns with your standard module requirements!`;
    }

    // 2. Cambridge Dynamic Responses
    if (board === "Cambridge") {
        if (lowerQuery.includes("physics") || lowerQuery.includes("science")) {
            return "<strong>Cambridge CIE Physics:</strong> Remember that Cambridge explicitly tests your understanding of practical assessment parameters (Paper 4 and Paper 6). Always write out equations clearly using standard SI units.";
        } else if (lowerQuery.includes("quiz") || lowerQuery.includes("exam")) {
            return "<strong>Cambridge IGCSE Style Question:</strong><br>Define 'velocity' and state whether it is a scalar or vector quantity. (Reply with your answer!)";
        }
        return `This concept fits directly within your <strong>Cambridge International</strong> framework. Would you like me to outline this using the official IGCSE or A-Level component breakdown?`;
    }

    // 3. Fallbacks for other boards (IB, IEB, WAEC)
    if (lowerQuery.includes("quiz") || lowerQuery.includes("exam")) {
        return `Here is an exam-style checkpoint for <strong>${board}</strong>: <br><br>What is the fundamental difference between inductive and deductive reasoning within your curriculum's core theory modules?`;
    }

    return `This is an excellent topic for <strong>${board}</strong> preparation. Let's break down the essential concepts step-by-step so you can nail your upcoming assessments.`;
}
