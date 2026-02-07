// Get elements
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

// Update stats in real-time
inputText.addEventListener("input", updateStats);

function updateStats() {
  const text = inputText.value.trim();
  const words = text === "" ? 0 : text.split(/\s+/).length;
  const chars = text.length;
  wordCount.textContent = words;
  charCount.textContent = chars;
}

function checkSpelling() {
  const text = inputText.value;
  const words = text.split(/\s+/);
  let corrected = words.map(word => {
    const cleanWord = word.toLowerCase().replace(/[^a-z]/gi,""); // remove punctuation
    return dictionary.includes(cleanWord) ? word : `[${word}]`;
  });
  outputText.value = corrected.join(" ");
}

// Convert to UPPERCASE
function toUpperCase() {
  const text = inputText.value;
  outputText.value = text.toUpperCase();
}

// Convert to lowercase
function toLowerCase() {
  const text = inputText.value;
  outputText.value = text.toLowerCase();
}

// Remove extra spaces
function removeExtraSpaces() {
  const text = inputText.value;
  outputText.value = text.replace(/\s+/g, ' ').trim();
}

// Clear input and output
function clearText() {
  inputText.value = "";
  outputText.value = "";
  updateStats();
}

// Copy output text to clipboard
function copyText() {
  if(outputText.value === "") return alert("Nothing to copy!");
  outputText.select();
  outputText.setSelectionRange(0, 99999); // For mobile
  navigator.clipboard.writeText(outputText.value);
  alert("Text copied to clipboard!");
}

// Small demo dictionary (you can expand)
const dictionary = ["this","is","a","mini","grammarly","example","text","helper","function","code","javascript","sentence","correct","word","typing"];

function checkSpelling() {
  const text = inputText.value;
  const words = text.split(/\s+/);
  let corrected = words.map(word => {
    const cleanWord = word.toLowerCase().replace(/[^a-z]/gi,""); // remove punctuation
    return dictionary.includes(cleanWord) ? word : `[${word}]`;
  });
  outputText.value = corrected.join(" ");
}
