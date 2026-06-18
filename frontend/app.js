
const form = document.getElementById("eventForm");
const chatContainer = document.getElementById("chatContainer");

form.addEventListener("submit", generatePlan);

async function generatePlan(e) {
    e.preventDefault();

    try {
        const payload = {
            eventType: document.getElementById("eventType").value,
            eventDate: document.getElementById("eventDate").value,
            
            
            
        };

        addUserMessage(payload);

        const loading = addLoading();

        const response = await fetch(
            "http://localhost:5001/api/events/generate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            }
        );

        const data = await response.json();

        loading.remove();

        displayAIResponse(data);

    } catch (error) {
        console.error(error);
        alert("Failed to generate plan");
    }
}

document.addEventListener("DOMContentLoaded", () => {

    const eventTypeInput =
        document.getElementById("eventType");

    document
        .querySelectorAll(".dropdown-menu li")
        .forEach(item => {

            item.addEventListener("click", () => {

                eventTypeInput.value =
                    item.textContent.trim();

            });

        });

});

function addUserMessage(data) {

    const div = document.createElement("div");

    div.className = "user-message";

    div.innerHTML = `
        <b>Event:</b> ${data.eventType}<br>
        <b>Location:</b> ${data.location}<br>
        <b>Budget:</b> ${data.budget}<br>
        <b>Guests:</b> ${data.guests}<br>
        <b>Venue Preference:</b> ${data.venuePreference}<br>
        <b>Indoor/Outdoor:</b> ${data.indoorOutdoor}<br>
        <b>Rooms:</b> ${data.rooms}<br>
        <b>Theme:</b> ${data.theme}<br>
        <b>Food Preference:</b> ${data.food}<br>
        <b>Photography:</b> ${data.photography}<br>
        <b>DJ:</b> ${data.dj}<br>
        <b>Accommodation:</b> ${data.accommodation}
    `;

    chatContainer.appendChild(div);

    scrollBottom();
}

function addLoading() {

    const div = document.createElement("div");

    div.className = "ai-message";

    div.innerHTML = `
        <div class="loading">
            Generating AI Event Plan...
        </div>
    `;

    chatContainer.appendChild(div);

    scrollBottom();

    return div;
}

function displayAIResponse(data) {

    const div = document.createElement("div");

    div.className = "ai-message";

    /*
      IMPORTANT:
      Backend should return:
      {
          aiPlan: htmlResponse
      }

      where htmlResponse = marked(aiResponse)
    */

    div.innerHTML = data.aiPlan;

    chatContainer.appendChild(div);

    scrollBottom();
}
   const aiResponse = result.response.text();

const htmlResponse = marked(aiResponse);

res.json({
    aiPlan: htmlResponse
});
function scrollBottom() {
    chatContainer.scrollTop =
        chatContainer.scrollHeight;
}