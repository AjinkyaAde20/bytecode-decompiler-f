// AJAX Controller for Form Submission, File Upload, and Download/Copy Functionality

document.getElementById('myForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Form submission logic
    const formData = new FormData(this);
    fetch('/upload', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
});

function downloadFile(fileName) {
    fetch(`/download/${fileName}`)
    .then(response => response.blob())
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
        console.error('Download error:', error);
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
    .then(() => {
        console.log('Text copied to clipboard');
    })
    .catch((error) => {
        console.error('Clipboard copy error:', error);
    });
}