
     document.addEventListener('copy', (e) => {
          e.preventDefault();
        });
        document.addEventListener('cut', (e) => {
          e.preventDefault();
        });
        document.addEventListener('paste', (e) => {
          e.preventDefault();
        });
       
        document.addEventListener("contextmenu", function (event) {
    event.preventDefault(); });
    
    document.onkeydown = (e) => {
    if (e.key == 123) {
        e.preventDefault();
    }
    if (e.ctrlKey && e.shiftKey && e.key == 'I') {
        e.preventDefault();
    }
    if (e.ctrlKey && e.shiftKey && e.key == 'C') {
        e.preventDefault();
    }
    if (e.ctrlKey && e.shiftKey && e.key == 'J') {
        e.preventDefault();
    }
    if (e.ctrlKey && e.key == 'U') {
        e.preventDefault();
    }
};
$(document).keydown(function (event) {
        if (event.keyCode == 123) { // Prevent F12
        return false;
    } else if (event.ctrlKey && event.shiftKey && event.keyCode == 73) { // Prevent Ctrl+Shift+I        
        return false;
    }
});



