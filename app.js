// Grab DOM elements
const chatInput = document.getElementById('chatInput');
const messagesContainer = document.getElementById('messagesContainer');

// Automatically push scrollbar down on launch
messagesContainer.scrollTop = messagesContainer.scrollHeight;

// Send message on 'Enter' key press
chatInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && chatInput.value.trim() !== "") {
        const messageText = chatInput.value.trim();
        
        // 1. Post user's custom message directly to feed
        appendMessage("Steve", "ST", messageText, true);
        chatInput.value = ""; // Clean input box immediately

        // 2. Trigger an automated, retro gaming reply from your friend
        setTimeout(() => {
            const replies = [
                "LET'S GOOO! Join my server realm, I just launched it!",
                "Add me on Xbox Live real quick so I can invite you to the game session.",
                "No lag at 60fps on Windows 10 edition hits different. Let's build a massive base tonight!",
                "Hurry up, we are waiting for you in the voice call!"
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            appendMessage("Neo_Gamer", "N1", randomReply, false, "#e74c3c");
        }, 1200);
    }
});

// Appends message block inside container
function appendMessage(author, initials, text, isSelf, authorColor = "#7289da") {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message';

    // Set layout styling values depending on message owner
    const avatarBg = isSelf ? "#43b581" : authorColor;
    const nameColor = isSelf ? "#ffffff" : authorColor;

    // Build the markup dynamically
    msgDiv.innerHTML = `
        <div class="msg-avatar" style="background: ${avatarBg};">${initials}</div>
        <div class="msg-content-wrapper">
            <div class="msg-header">
                <span class="msg-author" style="color: ${nameColor};">${author}</span>
                <span class="msg-timestamp">Today at ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
            <div class="msg-body">
                ${escapeHTML(text)}
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(msgDiv);
    
    // Smoothly drag chat container to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Escapes special characters to keep the site secure from code injection
function escapeHTML(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}