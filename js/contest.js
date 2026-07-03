import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
const form = document.getElementById("predictionForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const bill = document.getElementById("bill").value.trim();
    const team = document.getElementById("team").value;

    try {

        // Check if bill number already exists
        const q = query(
            collection(db, "predictions"),
            where("bill", "==", bill)
        );

        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            alert("❌ This bill number has already been used.");
            return;
        }

        // Save prediction
        await addDoc(collection(db, "predictions"), {
            name,
            phone,
            bill,
            team,
            submittedAt: new Date()
        });

        window.location.href = "success.html";

    } catch (error) {

        console.error(error);
        alert("Something went wrong. Please try again.");

    }

});

  