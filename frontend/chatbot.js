document.addEventListener('DOMContentLoaded', (event) => {
    const modal = document.getElementById("chatbotModal");
    const btn = document.getElementById("chatbotIcon");
    const span = document.getElementsByClassName("close")[0];
    const messages = document.getElementById('messages');

    // Initialize with a welcome message
    function initializeChat() {
        appendMessage('Chatbot', 'Hello! Welcome to Health Access. How can we help you?');
    }

    btn.onclick = function() {
        modal.style.display = "block";
        initializeChat();
    }

    span.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    function sendMessage() {
        const userInput = document.getElementById('userInput').value;
        if (userInput.trim()) {
            appendMessage('You', userInput);
            const response = getPredefinedResponse(userInput);
            appendMessage('Chatbot', response);
            document.getElementById('userInput').value = '';
        }
    }

    function appendMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.textContent = `${sender}: ${text}`;
        messages.appendChild(messageDiv);
        messages.scrollTop = messages.scrollHeight;
    }

    function getPredefinedResponse(query) {
        const lowerQuery = query.toLowerCase();

        if (["hello", "hi", "hey"].some(term => lowerQuery.includes(term))) {
            return "Hello! Welcome to Health Access. How can we help you?";
        } else if (lowerQuery.includes("ngo") || lowerQuery.includes("ngos")) {
            return "You can see a list of NGOs at Events Page. You can also tie up with us as a NGO! Visit NGO page to know more.";
        } else if (lowerQuery.includes("fundraiser")) {
            return "You can be a fundraiser at our Home page.";
        } else if (lowerQuery.includes("upcoming events") || lowerQuery.includes("events")) {
            return "You can check out the upcoming events at our Events page.";
        } else if (["good morning", "good evening", "good afternoon", "good night"].some(term => lowerQuery.includes(term))) {
            const greeting = query.match(/good (morning|evening|afternoon|night)/i)[0];
            return `${greeting}! How can I help you today?`;
        } else if (["ok", "okay", "good", "great"].some(term => lowerQuery.includes(term))) {
            return "If you need any more assistance, I'm here to help.";
        } else if (["bye", "thank you"].some(term => lowerQuery.includes(term))) {
            return "Happy to help. If you need any more assistance, I'm here to help.";
        } else if (["login", "sign in", "sign on", "log on", "sign up"].some(term => lowerQuery.includes(term))) {
            return `You can ${query} at our Home page.`;
        } else if (lowerQuery.includes("About") || lowerQuery.includes("what")) {
            return "At Health Access, our goal is to enhance the quality of life for individuals seeking better health and well-being. We are dedicated to bridging gaps in healthcare by collaborating with NGOs, hospitals, and community members to provide support and resources for those in need. ";
        } else if (lowerQuery.includes("book an appointment")) {
            return "To book an appointment, please visit our 'Sign in' section on the website. If you need further assistance, I can guide you through the process.";
        } else if (lowerQuery.includes("fundraiser status")) {
            return "You can check fundraiser approval status at our Home page.";
        } else if (lowerQuery.includes("insurance")) {
            return "We are working on a variety of insurance plans. For now, we don't have a insurance plans.";
        } else if (lowerQuery.includes("Hospitals")) {
            return  "You can check out the list of Hospitals near you at our Help page.";
        } else if (lowerQuery.includes("office hours")) {
            return "Our office hours are Monday to Friday from 9:00 AM to 5:00 PM. We are closed on weekends and public holidays. If you need assistance outside of these hours, please contact us through our website.";
        } else if (lowerQuery.includes("access my medical records")) {
            return "You can access your medical records through our secure patient portal.You can sign in from our Home page";
        } else if (lowerQuery.includes("feedback") || lowerQuery.includes("review")) {
            return "We value your feedback! You can provide feedback through our Home page.";
        } else if (lowerQuery.includes("where are you located")) {
            return "Our main office is located in Narhe, Pune.";
        } else if (lowerQuery.includes("camp") || lowerQuery.includes("host"))  {
            return "To find Camps or hosting an event, please visit our Events page ";
        } else if (lowerQuery.includes("doctor referral")) {
            return "If you need a referral to a specialist, please contact our support team or visit our 'Referrals' section on the website for more information.";
       } else if (lowerQuery.includes("billing inquiries")) {
            return "For any billing inquiries or issues, please contact us directly.";
        } else if (lowerQuery.includes("patient portal")) {
            return "You can access the patient portal through our website. If you need help logging in or using the portal, please reach out to our support team.";
        } else if (lowerQuery.includes("new") || lowerQuery.includes("registration")) {
            return "To register as a new patient, please visit our 'Sign up' section on the website.";
        } else if (lowerQuery.includes("emergency") || lowerQuery.includes("help"))  {
            return "For emergency contact, please click on Quick Help on our Home page ";
        } else if (lowerQuery.includes("what to bring to appointment")) {
            return "For your appointment, please bring a valid ID, your insurance card, and any relevant medical records or documents. If you have specific questions, please contact us.";
        } else if (lowerQuery.includes("privacy policy")) {
            return "You can read our privacy policy on our website. It details how we handle and protect your personal information.";
        } else {
            return "I'm sorry, I didn't understand that. Can you please rephrase your question or ask something else?";
        }
    }

    document.getElementById('userInput').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});


const messagesContainer = document.getElementById('chatbot-messages');
const sendButton = document.querySelector('#chatbot-input button');
const textarea = document.querySelector('#chatbot-input textarea');

sendButton.addEventListener('click', () => {
    const newMessage = document.createElement('div');
    newMessage.textContent = textarea.value;
    messagesContainer.appendChild(newMessage);
    
    textarea.value = ''; // Clear the input

    // Scroll to the bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

