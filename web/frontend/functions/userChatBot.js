export async function chatBot(prompt) {
    try {
        const response = await fetch('api/gemini/ai-chat-bot', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt })
        });

        if (!response.ok) {
            throw new Error('Failed to fetch Gemini response');
        }

        return await response.json();
    }
    catch (error) {
        console.error('Error getting Gemini response: ', error);
    }
}

export function addMessage(messagesArray, who, msg, sum = null) {
    const obj = {
        role: who,
        message: msg,
        summary: sum
    };

    messagesArray.push(obj);
}

export function buildPrompt(messagesArray, userPrompt) {
    let context = '';
    if (messagesArray.length > 0) {
        messagesArray.forEach((convo, index) => {
            context += `[${index}] ${convo.role}: ${convo.summary ? convo.summary : convo.message}\n`;
        });
    }
    const prompt = `
    You are an AI chatbot in my project.
    Return a JSON object with two fields:
    - "answer": your reply to the user
    - "summary": a short summary of your answer (keep important details, discard small talk)

    Previous conversation context:
    ${context}

    User prompt: ${userPrompt}
    `;

    return prompt;
}

export function appendConversation(conversation, role, text) {
    const textarea = document.createElement('textarea');
    textarea.textContent = text;
    textarea.classList.add(role);
    textarea.readOnly = true;

    // Auto-size the textarea to fit content
    textarea.style.height = 'auto';
    setTimeout(() => {
        textarea.style.height = textarea.scrollHeight + 'px';
    }, 0);

    conversation.appendChild(textarea);
    conversation.scrollTop = conversation.scrollHeight;
}

export function showLoading(conversation) {
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('loading');
    loadingDiv.innerHTML = `
        <span>🤖</span>
        <span>AI is thinking</span>
        <div class="loading-dots">
            <div class="loading-dot"></div>
            <div class="loading-dot"></div>
            <div class="loading-dot"></div>
        </div>
    `;

    conversation.appendChild(loadingDiv);
    conversation.scrollTop = conversation.scrollHeight;
    return loadingDiv;
}