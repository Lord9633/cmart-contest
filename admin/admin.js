import { db } from "../js/firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const totalEntries = document.getElementById("totalEntries");
const searchInput = document.getElementById("searchInput");
const participantsTable = document.getElementById("participantsTable");
const exportBtn = document.getElementById("exportBtn");

let participants = [];

async function loadParticipants() {

    try {

        const q = query(
            collection(db, "predictions"),
            orderBy("submittedAt", "desc")
        );

        const snapshot = await getDocs(q);

        totalEntries.textContent = snapshot.size;

        participants = [];

        snapshot.forEach((doc) => {
            participants.push(doc.data());
        });

        displayParticipants(participants);

    } catch (error) {

        console.error(error);
        alert("Unable to load participants.");

    }

}

function displayParticipants(list) {

    participantsTable.innerHTML = "";

    list.forEach(data => {

        participantsTable.innerHTML += `
            <tr>
                <td>${data.name}</td>
                <td>${data.phone}</td>
                <td>${data.bill}</td>
                <td>${data.team}</td>
            </tr>
        `;

    });

}

searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = participants.filter(data => {

        return (
            data.name.toLowerCase().includes(value) ||
            String(data.phone).toLowerCase().includes(value) ||
            String(data.bill).toLowerCase().includes(value)
        );

    });

    displayParticipants(filtered);

});

loadParticipants();
exportBtn.addEventListener("click", () => {

    let csv = "Name,Phone,Bill Number,Prediction\n";

    participants.forEach(data => {

        csv += `"${data.name}","${data.phone}","${data.bill}","${data.team}"\n`;

    });

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "C-Mart-Participants.csv";

    a.click();

    URL.revokeObjectURL(url);

});