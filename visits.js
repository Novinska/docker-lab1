async function registerVisit() {
  const counter = document.getElementById("visits-count");

  try {
    const response = await fetch("/api/visits", {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("Failed to register visit");
    }

    const data = await response.json();

    counter.textContent = data.count;
  } catch (error) {
    console.error(error);
    counter.textContent = "Недоступно";
  }
}

registerVisit();
