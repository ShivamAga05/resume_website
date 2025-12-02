function submitForm(event) {
    event.preventDefault();
    document.getElementById('form-status').innerText = "Message Sent Successfully! (Demo Only)";
    return false;
}
