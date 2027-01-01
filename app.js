const menu = document.querySelector(".menu"), nav = document.querySelector("#nav");
const setMenu = (open) => { menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); };
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#form");
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = form.querySelector("button"), status = document.querySelector("#status");
  button.disabled = true; status.textContent = "Sending…";
  try {
    const res = await fetch("https://script.google.com/macros/s/AKfycbwkfPe_SqVc-InQUZZnDStVBvL0jPwz-q4onI32fi331GIHav5nvQRfGa80dwkjNv0/exec", { method: "POST", body: new URLSearchParams(new FormData(form)) });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);
    location.href = "thanks.html";
  } catch {
    button.disabled = false;
    status.textContent = "Your message wasn’t sent. Please try again or email me.";
  }
});
