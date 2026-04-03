function startExperience() {
    // Play Music
    const music = document.getElementById('birthday-song');
    music.play();

    // Hide Unlock Screen
    document.getElementById('unlock-screen').style.display = 'none';
}

// Simple parallax for the BIG 21 text
window.addEventListener('scroll', () => {
    let scroll = window.scrollY;
    document.querySelector('.big-21').style.transform = `translateX(-${scroll * 0.2}px)`;
});