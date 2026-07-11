/* ============================================================
   home.js
   Shared script for index.html
   Built collaboratively by the group.
   Features:
     1. Real-time digital clock (setInterval)
     2. Typewriter effect for the welcome paragraph
   ============================================================ */

// Formats a Date object into a readable HH:MM:SS + full date string
function formatClock(now) {
  const time = now.toLocaleTimeString('en-GB'); // HH:MM:SS 24hr format
  const date = now.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  return `${date} — ${time}`;
}

// Creates the clock element inside the header and starts updating it every second
function startLiveClock() {
  const header = document.querySelector('header');
  if (!header) return;

  const clockEl = document.createElement('p');
  clockEl.id = 'liveClock';
  header.appendChild(clockEl);

  // Update immediately, then every second
  const tick = () => { clockEl.textContent = formatClock(new Date()); };
  tick();
  setInterval(tick, 1000);
}

// Types out a block of text (which may contain <br> line breaks) letter by letter
function typeWriterEffect(targetParagraph, speed) {
  // Split the original text on the <br> tags so we can re-insert real line breaks
  const rawHtml = targetParagraph.innerHTML;
  const lines = rawHtml.split(/<br\s*\/?>/i).map(line => line.trim()).filter(Boolean);

  targetParagraph.innerHTML = ''; // clear before typing

  let lineIndex = 0;
  let charIndex = 0;

  function typeNextChar() {
    if (lineIndex >= lines.length) return; // finished typing all lines

    const currentLine = lines[lineIndex];

    if (charIndex < currentLine.length) {
      targetParagraph.innerHTML += currentLine.charAt(charIndex);
      charIndex++;
      setTimeout(typeNextChar, speed);
    } else {
      // Move to next line
      if (lineIndex < lines.length - 1) {
        targetParagraph.innerHTML += '<br>';
      }
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNextChar, speed);
    }
  }

  typeNextChar();
}

// Finds the welcome paragraph on the home page and kicks off the typewriter effect
function startWelcomeTypewriter() {
  const welcomeHeading = Array.from(document.querySelectorAll('main h2'))
    .find(h => h.textContent.trim().toLowerCase() === 'welcome');

  if (!welcomeHeading) return;
  const welcomeParagraph = welcomeHeading.nextElementSibling;
  if (!welcomeParagraph || welcomeParagraph.tagName !== 'P') return;

  typeWriterEffect(welcomeParagraph, 28);
}

// Runs once the DOM is ready
document.addEventListener('DOMContentLoaded', function () {
  startLiveClock();
  startWelcomeTypewriter();
});
