/* ==================================== */
/* ======= GLOBAL VARIABLES =========== */
/* ==================================== */
let totalCount = 0;
let currentIndex = 0;

let K = parseInt(document.getElementById('compressionSlider').value);
function updateK(value) { currentK = parseInt(value); }


// Step 1: Check for change
document.getElementById("previewImage")