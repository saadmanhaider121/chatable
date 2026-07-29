// =========================
// ELEMENTS
// =========================

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messagesContainer = document.getElementById("messages");

const newChatBtn = document.getElementById("newChatBtn");
const chatList = document.getElementById("chatList");

const searchInput = document.getElementById("searchInput");

const typingIndicator = document.getElementById("typingIndicator");

const attachBtn = document.getElementById("attachBtn");
const fileInput = document.getElementById("fileInput");

const emojiBtn = document.getElementById("emojiBtn");

const chatUserName = document.getElementById("chatUserName");
const chatStatus = document.getElementById("chatStatus");


// =========================
// CHAT DATA
// =========================

let currentUser = "John Doe";

let chats = [
    {
        name: "John Doe",
        initials: "JD",
        lastMessage: "Hey, how are you?",
        time: "10:42 AM"
    },
    {
        name: "Alex Smith",
        initials: "AS",
        lastMessage: "See you tomorrow!",
        time: "Yesterday"
    }
];


// =========================
// GET CURRENT TIME
// =========================

function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });
}


// =========================
// ADD MESSAGE
// =========================

function addMessage(text, type) {

    if (!text.trim()) {
        return;
    }

    const message = document.createElement("div");

    message.classList.add(
        "message",
        type
    );


    if (type === "received") {

        message.innerHTML = `
      <div class="message-avatar">
        ${getInitials(currentUser)}
      </div>

      <div class="message-content">

        <div class="message-bubble">
          ${escapeHTML(text)}
        </div>

        <span class="message-time">
          ${getCurrentTime()}
        </span>

      </div>
    `;

    } else {

        message.innerHTML = `

      <div class="message-content">

        <div class="message-bubble">
          ${escapeHTML(text)}
        </div>

        <span class="message-time">
          ${getCurrentTime()}
        </span>

      </div>

    `;
    }


    messagesContainer.appendChild(message);

    scrollToBottom();
}


// =========================
// SEND MESSAGE
// =========================

function sendMessage() {

    const text = messageInput.value.trim();

    if (!text) {
        return;
    }

    // Add user's message
    addMessage(text, "sent");

    // Clear input
    messageInput.value = "";

    // Update chat preview
    updateChatPreview(text);

    // Show fake typing indicator
    showTyping();


    // Simulate response
    setTimeout(() => {

        hideTyping();

        const replies = [
            "That sounds great!",
            "Nice! Tell me more.",
            "Awesome!",
            "I understand.",
            "Sounds good to me!",
            "That's interesting!",
            "Cool! 😊"
        ];

        const randomReply =
            replies[
            Math.floor(Math.random() * replies.length)
            ];

        addMessage(randomReply, "received");

        updateChatPreview(randomReply);

    }, 1200);
}


// =========================
// SEND BUTTON
// =========================

sendBtn.addEventListener(
    "click",
    sendMessage
);


// =========================
// ENTER TO SEND
// =========================

messageInput.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            sendMessage();
        }
    }
);


// =========================
// TYPING INDICATOR
// =========================

function showTyping() {

    typingIndicator.classList.remove(
        "hidden"
    );

    scrollToBottom();
}


function hideTyping() {

    typingIndicator.classList.add(
        "hidden"
    );
}


// =========================
// SCROLL TO BOTTOM
// =========================

function scrollToBottom() {

    messagesContainer.scrollTop =
        messagesContainer.scrollHeight;
}


// =========================
// UPDATE CHAT PREVIEW
// =========================

function updateChatPreview(message) {

    const activeChat =
        document.querySelector(
            ".chat-item.active"
        );

    if (!activeChat) {
        return;
    }

    const preview =
        activeChat.querySelector(
            ".chat-info p"
        );

    const time =
        activeChat.querySelector(
            ".chat-time"
        );

    if (preview) {
        preview.textContent =
            message;
    }

    if (time) {
        time.textContent =
            getCurrentTime();
    }
}


// =========================
// GET INITIALS
// =========================

function getInitials(name) {

    return name
        .split(" ")
        .map(
            word =>
                word[0]
        )
        .join("")
        .substring(0, 2)
        .toUpperCase();
}


// =========================
// ESCAPE HTML
// =========================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text;

    return div.innerHTML;
}


// =========================
// NEW CHAT
// =========================

newChatBtn.addEventListener(
    "click",
    () => {

        const name =
            prompt(
                "Enter the name of the person:"
            );

        if (!name || !name.trim()) {
            return;
        }

        const cleanName =
            name.trim();

        const initials =
            getInitials(cleanName);


        const chatItem =
            document.createElement("div");

        chatItem.classList.add(
            "chat-item",
            "active"
        );


        document
            .querySelectorAll(".chat-item")
            .forEach(item => {

                item.classList.remove(
                    "active"
                );

            });


        chatItem.innerHTML = `

      <div class="chat-avatar">
        ${initials}
      </div>

      <div class="chat-info">

        <h3>
          ${escapeHTML(cleanName)}
        </h3>

        <p>
          Start a new conversation
        </p>

      </div>

      <span class="chat-time">
        Now
      </span>

    `;


        chatList.prepend(
            chatItem
        );


        currentUser =
            cleanName;


        chatUserName.textContent =
            cleanName;


        chatStatus.textContent =
            "Online";


        chatList
            .querySelectorAll(".chat-item")
            .forEach(item => {

                item.classList.remove(
                    "active"
                );

            });


        chatItem.classList.add(
            "active"
        );


        messagesContainer.innerHTML = "";


        addMessage(
            `Hi! This is a new conversation with ${cleanName}.`,
            "received"
        );


        attachChatClick(
            chatItem
        );

    }
);


// =========================
// CHAT ITEM CLICK
// =========================

function attachChatClick(item) {

    item.addEventListener(
        "click",
        () => {

            document
                .querySelectorAll(".chat-item")
                .forEach(chat => {

                    chat.classList.remove(
                        "active"
                    );

                });


            item.classList.add(
                "active"
            );


            const name =
                item.querySelector(
                    ".chat-info h3"
                )?.textContent ||
                "User";


            currentUser =
                name.trim();


            chatUserName.textContent =
                currentUser;


            messagesContainer.innerHTML = "";


            addMessage(
                `You are now chatting with ${currentUser}.`,
                "received"
            );

        }
    );
}


// Attach click events to existing chats

document
    .querySelectorAll(".chat-item")
    .forEach(
        attachChatClick
    );


// =========================
// SEARCH CHATS
// =========================

searchInput.addEventListener(
    "input",
    () => {

        const searchTerm =
            searchInput.value
                .toLowerCase()
                .trim();


        document
            .querySelectorAll(".chat-item")
            .forEach(item => {

                const name =
                    item
                        .querySelector(
                            ".chat-info h3"
                        )
                        ?.textContent
                        .toLowerCase() ||
                    "";


                if (
                    name.includes(
                        searchTerm
                    )
                ) {

                    item.style.display =
                        "flex";

                } else {

                    item.style.display =
                        "none";

                }

            });

    }
);


// =========================
// FILE ATTACHMENT
// =========================

attachBtn.addEventListener(
    "click",
    () => {

        fileInput.click();

    }
);


fileInput.addEventListener(
    "change",
    () => {

        const file =
            fileInput.files[0];

        if (!file) {
            return;
        }


        addMessage(
            `📎 Attached file: ${file.name}`,
            "sent"
        );


        fileInput.value = "";

    }
);


// =========================
// EMOJI BUTTON
// =========================

emojiBtn.addEventListener(
    "click",
    () => {

        const emojis = [
            "😊",
            "😂",
            "❤️",
            "🔥",
            "👍",
            "🎉",
            "😎",
            "👋"
        ];


        const emoji =
            emojis[
            Math.floor(
                Math.random() *
                emojis.length
            )
            ];


        messageInput.value +=
            emoji;


        messageInput.focus();

    }
);


// =========================
// INITIAL SCROLL
// =========================

scrollToBottom();