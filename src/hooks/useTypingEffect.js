import { useEffect, useState } from "react";

function useTypingEffect(
words,
typingSpeed = 85,
deletingSpeed = 45,
pauseTime = 1600
) 
{
const [wordIndex, setWordIndex] = useState(0);
const [characterIndex, setCharacterIndex] = useState(0);
const [deleting, setDeleting] = useState(false);

useEffect(() => {
const currentWord = words[wordIndex];

let delay = deleting ? deletingSpeed : typingSpeed;

if (!deleting && characterIndex === currentWord.length) {
  delay = pauseTime;
}

const timer = setTimeout(() => {
if (!deleting) {
if (characterIndex < currentWord.length) {
setCharacterIndex((previous) => previous + 1);
} else {
setDeleting(true);
}
} else {
if (characterIndex > 0) {
setCharacterIndex((previous) => previous - 1);
} else {
setDeleting(false);
setWordIndex((previous) => (previous + 1) % words.length);
}
}
}, delay);

return () => clearTimeout(timer);
}, 
[
words,
wordIndex,
characterIndex,
deleting,
typingSpeed,
deletingSpeed,
pauseTime
]);

return words[wordIndex].substring(0, characterIndex);
}

export default useTypingEffect;