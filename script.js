
import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// SUPABASE CONFIGURATION 
const SUPABASE_URL = "https://ekmqmjyzrzylztefbmwf.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZIgmklD-JwYKpbuj4jAdTg_sGc-ObKb";

// Connect to Supabase
const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Update footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// CONTACT FORM
const contactForm =
    document.getElementById("contact-form");

const statusMessage =
    document.getElementById("form-status");

const submitButton =
    document.getElementById("submit-btn");

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    if (name.length < 2 || message.length < 5) {
        statusMessage.textContent =
            "Please enter valid details.";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    statusMessage.textContent = "";

    try {

        const { error } = await supabase
            .from("messages")
            .insert([
                {
                    name: name,
                    email: email,
                    message: message
                }
            ]);

        if (error) {
            throw error;
        }

        statusMessage.textContent =
            "Message sent successfully! Thank you.";

        contactForm.reset();

    } catch (error) {

        console.error("Submission error:", error);

        statusMessage.textContent =
            "Unable to send your message. Please try again.";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Send Message";

    }

});
