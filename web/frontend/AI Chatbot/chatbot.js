import { chatBot, addMessage, buildPrompt, appendConversation, showLoading } from '../functions/userChatBot.js'

const messages = [];
const conversation = document.getElementById('conversation');
const input = document.getElementById('user-prompt');
const submitButton = document.getElementById('submit-btn');
const photoButton = document.getElementById('photo-btn');

// Handle auto-resizing textarea
input.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});

input.addEventListener('keypress', function (event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        submitButton.click();
    }
});

submitButton.addEventListener('click', async function () {    
    const userPrompt = input.value.trim();

    if (!userPrompt || userPrompt.length === 0) {
        input.style.borderColor = '#ef4444';
        setTimeout(() => {
            input.style.borderColor = '#e5e7eb';
        }, 1000);
        return;
    }

    // Add user message
    appendConversation(conversation, 'user', userPrompt);
    input.value = '';
    input.style.height = 'auto';

    // Show loading
    const loading = showLoading(conversation);
    submitButton.disabled = true;

    // Send prompt to the AI
    const responseText = await chatBot(buildPrompt(messages, userPrompt));
    const cleanedResponseText = responseText.result.replace(/```json|```/g, '').trim();

    try {
        const aiobj = JSON.parse(cleanedResponseText);

        addMessage(messages, 'user', userPrompt);
        addMessage(messages, 'ai', aiobj.answer, aiobj.summary);
        loading.remove();
        appendConversation(conversation, 'ai', aiobj.answer);
        submitButton.disabled = false;
    }
    catch (error) {
        console.error('Could not parse cleaned JSON');
    }

    if (messages.length === 40) {
        input.setAttribute('disabled', '');
    }
});