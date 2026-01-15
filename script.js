
const introText = "Hello! I'm Charles S. Kurais, a currently a 3rd year BSIT student who is passionate about technology and I love coding and creating innovative solutions.";
const introElement = document.querySelector('header p');
let i = 0;
function typeWriter() {
    if (i < introText.length) {
        introElement.innerHTML += introText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}
window.addEventListener('load', typeWriter);

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


const photo = document.querySelector('.photo');
photo.style.animation = 'float 3s ease-in-out infinite';

const style = document.createElement('style');
style.textContent = `
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
}
`;
document.head.appendChild(style);

document.querySelectorAll('.project').forEach(project => {
    project.addEventListener('mouseenter', () => {
        project.style.transform = 'scale(1.05)';
        project.style.boxShadow = '0 8px 16px rgba(0,0,0,0.5)';
    });
    project.addEventListener('mouseleave', () => {
        project.style.transform = 'scale(1)';
        project.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
    });
});