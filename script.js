// 팝업 열기/닫기
function openPopup(id) {
    const popup = document.getElementById(id);
    popup.style.display = 'block';
    popup.style.top = '20%'; // 나타날 초기 위치
    popup.style.left = '30%';
}

function closePopup(id) {
    document.getElementById(id).style.display = 'none';
}

// 드래그 기능 구현
const popups = document.querySelectorAll('.popup');

popups.forEach(popup => {
    const header = popup.querySelector('.popup-header');
    let isDragging = false;
    let offset = { x: 0, y: 0 };

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        offset.x = e.clientX - popup.offsetLeft;
        offset.y = e.clientY - popup.offsetTop;
        popup.style.zIndex = 1000; // 드래그 중인 팝업을 맨 위로
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        popup.style.left = (e.clientX - offset.x) + 'px';
        popup.style.top = (e.clientY - offset.y) + 'px';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
});