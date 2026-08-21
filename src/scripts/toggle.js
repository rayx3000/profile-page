export function toggleVisibilityOnClick(button, container) {
    if (!button || !container) {
        console.warn("Button or container not found");
        return;
    }
    
    container.style.display = "none";
    
    let isVisible = false;
    
    button.addEventListener("click", (e) => {
        e.stopPropagation();
        isVisible = !isVisible;
        container.style.display = isVisible ? "block" : "none";
    });

    document.addEventListener("click", (e) => {
        if (!container.contains(e.target) && !button.contains(e.target)) {
            isVisible = false;
            container.style.display = "none";
        }
    });
}
