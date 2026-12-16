// Mobile nav toggle
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });

  // Close menu when a link is clicked
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

// Reveal-on-scroll (subtle)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".service-card, .step, .why-item").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

// Animated workspace controls
const workspaceDemo = document.getElementById("workspaceDemo");
const motionToggle = document.getElementById("motionToggle");

if (workspaceDemo && motionToggle) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) workspaceDemo.classList.add("is-paused");

  motionToggle.addEventListener("click", () => {
    const isPaused = workspaceDemo.classList.toggle("is-paused");
    motionToggle.setAttribute("aria-pressed", String(isPaused));
    motionToggle.setAttribute("aria-label", isPaused ? "تشغيل الحركة" : "إيقاف الحركة");
    motionToggle.textContent = isPaused ? "▶" : "Ⅱ";
  });
}

// Interactive controls and drag behavior for the workspace preview.
const workspaceWindow = document.querySelector(".workspace-window");
const workspaceBar = document.getElementById("workspaceDragHandle");
const workspaceRestore = document.querySelector(".workspace-restore");

if (workspaceDemo && workspaceWindow && workspaceBar) {
  const maximizeButton = workspaceDemo.querySelector('[data-workspace-action="maximize"]');
  workspaceDemo.querySelectorAll("[data-workspace-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.workspaceAction;
      if (action === "close") {
        workspaceDemo.classList.add("is-closed");
        workspaceRestore.hidden = false;
      } else if (action === "minimize") {
        workspaceWindow.classList.toggle("is-collapsed");
        workspaceWindow.classList.remove("is-maximized");
        maximizeButton.setAttribute("aria-pressed", "false");
      } else if (action === "maximize") {
        const maximized = workspaceWindow.classList.toggle("is-maximized");
        workspaceWindow.classList.remove("is-collapsed");
        maximizeButton.setAttribute("aria-pressed", String(maximized));
      }
    });
  });

  workspaceRestore.addEventListener("click", () => {
    workspaceDemo.classList.remove("is-closed");
    workspaceRestore.hidden = true;
  });

  let dragPointer = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  const getOffset = (name) => parseFloat(workspaceWindow.style.getPropertyValue(name)) || 0;

  workspaceBar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button") || workspaceWindow.classList.contains("is-maximized")) return;
    dragPointer = event.pointerId;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragOffsetX = getOffset("--workspace-drag-x");
    dragOffsetY = getOffset("--workspace-drag-y");
    workspaceBar.setPointerCapture(dragPointer);
  });

  workspaceBar.addEventListener("pointermove", (event) => {
    if (event.pointerId !== dragPointer) return;
    const maxX = Math.max(45, (workspaceDemo.clientWidth - workspaceWindow.offsetWidth) / 2);
    const maxY = Math.max(35, (workspaceDemo.clientHeight - workspaceWindow.offsetHeight) / 2);
    const nextX = Math.max(-maxX, Math.min(maxX, dragOffsetX + event.clientX - dragStartX));
    const nextY = Math.max(-maxY, Math.min(maxY, dragOffsetY + event.clientY - dragStartY));
    workspaceWindow.style.setProperty("--workspace-drag-x", `${nextX}px`);
    workspaceWindow.style.setProperty("--workspace-drag-y", `${nextY}px`);
  });

  const stopDragging = (event) => {
    if (event.pointerId === dragPointer) dragPointer = null;
  };
  workspaceBar.addEventListener("pointerup", stopDragging);
  workspaceBar.addEventListener("pointercancel", stopDragging);
}
