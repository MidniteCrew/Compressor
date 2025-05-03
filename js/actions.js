// Globals
const previewImage = document.getElementById("previewImage");
const queueContainer = document.getElementById("imageQueue");
let originalFileName = ""; // Store the name of the preview image

/* =========================================== */
/* ========== Button 1: Add Image ============ */
/* =========================================== */
function addImage (){ 
    document.getElementById("imageInput").click(); 
}

/* =============================================== */
/* ========== Button 2: Load Image(s) ============ */
/* =============================================== */
function loadImage(event){
    const files = event.target.files; // store all uploaded files
    queueContainer.innerHTML = ""; // clear previous image

    // Ensure that at least 1 file was selected
    if (files.length > 0){
        // Step 1: Set "thumbnail"
        const firstFile = files[0];
        originalFileName = firstFile.name.split('.').slice(0, -1).join('.'); // remove extension
        previewImage.src = URL.createObjectURL(firstFile);

        // Step 2: Enqueue the other images
        for (let i = 1; i < files.length; i++){
            const file = files[i];
            const img = document.createElement("img");
            img.src = URL.createObjectURL(file);
            img.classList.add("queueItem"); // add to class 

            // Store the file name without extension (property)
            img.dataset.filename = file.name.split('.').slice(0, -1).join('.');

//TODO:     // STATE n: Swap this image with preview
            img.onclick = function () {
                const tempSRC = previewImage.src;
                // Enqueued Image <--> Preview Image
                previewImage.src = img.src;
                img.src = tempSRC;
                // Swap file names
                const tempName = originalFileName;
                originalFileName = img.dataset.filename;
                img.dataset.filename = tempName;
            }
            queueContainer.appendChild(img);
        }
    }
}

/* ================================================= */
/* ========== Button 2: Download Image ============= */
/* ================================================= */
function downloadImage() {
    const link = document.createElement("a");
    link.href = previewImage.src;
    link.download = originalFileName ? `${originalFileName}_compressed.jpg` : "image_compressed.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/* ================================================= */
/* ========== Button 2: Reset Images =============== */
/* ================================================= */
function reset () {
    const confirmReset = confirm("Are you sure you want to reset all images?");
    if (!confirmReset) return;

    previewImage.src = "#"; 
    queueContainer.innerHTML = ""; 
    originalFileName = ""; 
    document.getElementById("imageInput").value = ""; 
}