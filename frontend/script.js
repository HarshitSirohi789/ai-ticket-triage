async function submitTicket() {
  const message = document.getElementById("msg").value;

  const res = await fetch("http://localhost:5000/tickets/analyze", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({message})
  });

  const data = await res.json();

  document.getElementById("result").innerHTML =
    `Category: ${data.category}<br>
     Priority: ${data.priority}<br>
     Confidence: ${data.confidence}`;

  loadTickets();
}

async function loadTickets(){
  const res = await fetch("http://localhost:5000/tickets");
  const tickets = await res.json();

  document.getElementById("list").innerHTML =
    tickets.map(t=>`<li>${t.message} - ${t.priority}</li>`).join("");
}

loadTickets();