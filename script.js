function chatbot(userInput) {
    userInput = userInput.toLowerCase();

    if (userInput.includes("name")) {
        return "The institute name is ABC Institute of Technology.";

    } else if (userInput.includes("course") || userInput.includes("program")) {
        return "We offer B.Tech, M.Tech, MBA, and Diploma courses.";

    } else if (userInput.includes("fee")) {
        return "The annual fee ranges from ₹80,000 to ₹1,20,000 depending on the course.";

    } else if (userInput.includes("admission")) {
        return "Admissions are based on entrance exams and merit.";

    } else if (userInput.includes("eligibility")) {
        return "Eligibility varies by course. Generally, 10+2 is required for undergraduate programs.";

    } else if (userInput.includes("timing") || userInput.includes("class time")) {
        return "Classes run from 9:00 AM to 4:00 PM.";

    } else if (userInput.includes("working days")) {
        return "The institute operates from Monday to Friday.";

    } else if (userInput.includes("location") || userInput.includes("address")) {
        return "We are located at Main Road, City Center, New Delhi.";

    } else if (userInput.includes("contact") || userInput.includes("phone")) {
        return "You can contact us at +91-9876543210.";

    } else if (userInput.includes("email")) {
        return "Our official email is info@abcinstitute.edu";

    } else if (userInput.includes("hostel")) {
        return "Yes, hostel facilities are available for both boys and girls.";

    } else if (userInput.includes("placement")) {
        return "We provide excellent placement support with top companies visiting every year.";

    } else if (userInput.includes("bye") || userInput.includes("exit")) {
        return "Thank you for contacting us. Have a great day!";

    } else {
        return "Sorry, I didn't understand that. Please ask about institute-related information.";
    }
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let chatBox = document.getElementById("chat-box");

    let userText = input.value;
    if (userText === "") return;

    chatBox.innerHTML += `<div class="user">You: ${userText}</div>`;

    let botReply = chatbot(userText);
    chatBox.innerHTML += `<div class="bot">Bot: ${botReply}</div>`;

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}
