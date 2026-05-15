const tbody = document.getElementById("bookings-body");
const message = document.getElementById("message");

function showMessage(text, type = "danger") {
    message.textContent = text;
    message.className = `alert alert-${type}`;
}

function statusBadge(status) {
    const statusClass = status === "Paid"
        ? "text-bg-success"
        : status === "Cancelled"
            ? "text-bg-danger"
            : "text-bg-warning";

    return `<span class="badge badge-status ${statusClass}">${status}</span>`;
}

async function render() {
    try {
        const bookings = await storeHttp.getAll();
        tbody.innerHTML = "";

        if (bookings.length === 0) {
            tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted">No bookings yet.</td></tr>`;
            return;
        }

        for (const booking of bookings) {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${booking.customerName}</td>
                <td>${booking.eventName}</td>
                <td>${booking.eventType}</td>
                <td>${booking.eventDate}</td>
                <td>${booking.seatNumber}</td>
                <td>${booking.ticketQuantity}</td>
                <td>€${Number(booking.ticketPrice).toFixed(2)}</td>
                <td>${statusBadge(booking.status)}</td>
                <td class="text-end">
                    <a class="btn btn-sm btn-outline-primary" href="edit-booking.html?id=${booking.id}">Edit</a>
                    <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${booking.id}">Delete</button>
                </td>
            `;

            tbody.appendChild(tr);
        }
    } catch (error) {
        showMessage("The API is not running. Start the back-end first, then refresh this page.");
    }
}

tbody.addEventListener("click", async (e) => {
    const button = e.target.closest("button[data-action='delete']");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    if (confirm("Delete this booking?")) {
        await storeHttp.delete(id);
        render();
    }
});

render();
