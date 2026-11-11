
const apiUrl = "https://ywyjk80ou9.execute-api.ap-south-1.amazonaws.com/visitors";

async function getVisitorCount() {

    try {

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        document.getElementById("visitor-count").innerText =
            data.visitorCount;

    } catch (error) {

        console.error("Visitor Counter Error:", error);

        document.getElementById("visitor-count").innerText =
            "Unavailable";
    }
}

getVisitorCount();
