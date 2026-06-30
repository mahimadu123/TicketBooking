const API_URL = "https://6a4283197602860e65219465.mockapi.io/bookings"; 

const detailsform = document.getElementById("booking_form");
const bookingsList = document.getElementById("bookings_list");
const filterSelect = document.getElementById("filter");
const submitBtn = document.getElementById("submit_btn");
const editIdInput = document.getElementById("edit_id");

document.addEventListener("DOMContentLoaded", fetchBookings);

async function fetchBookings() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        renderBookings(data);
    } catch (error) {
        console.error("Data fetch cheyadam lo error:", error);
    }
}

function getBusName(value) {
    const busTypes = {
        'bus1': 'Sitting non Ac',
        'bus2': 'Sleeper non Ac',
        'bus3': 'Sitting Ac',
        'bus4': 'Sleeper Ac'
    };
    return busTypes[value] || value;
}

function renderBookings(bookings) {
    bookingsList.innerHTML = "";
    const selectedFilter = filterSelect.value;

    bookings.forEach(booking => {
        // Filter logic
        if (selectedFilter !== "all" && booking.type !== selectedFilter) {
            return; 
        }

        const li = document.createElement("li");
        li.className = "booking-card";

        li.innerHTML = `
            <div class="card-details">
                <p><strong>Name:</strong> ${booking.username}</p>
                <p><strong>Age:</strong> ${booking.age} | <strong>Phone:</strong> ${booking.phn}</p>
                <p><strong>Email:</strong> ${booking.mail}</p>
                <p><strong>Bus Type:</strong> <span class="bus-badge">${getBusName(booking.type)}</span></p>
            </div>
            <div class="card-actions">
                <button onclick="editBooking('${booking.id}', '${booking.username}', '${booking.age}', '${booking.phn}', '${booking.mail}', '${booking.type}')" class="btn-edit">Edit</button>
                <button onclick="deleteBooking('${booking.id}')" class="btn-delete">Delete</button>
            </div>
        `;
        bookingsList.appendChild(li);
    });
}

detailsform.addEventListener("submit", async function(event) {
    event.preventDefault();
    
    const id = editIdInput.value;
    const user_details = {
        username: document.getElementById("username").value.trim(),
        age: document.getElementById("age").value.trim(),
        phn: document.getElementById("phn_num").value.trim(),
        mail: document.getElementById("mail").value.trim(),
        type: document.getElementById("category").value
    };

    if (id === "") {
        try {
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user_details)
            });
            alert("Ticket Booked Permanently!");
        } catch (error) {
            console.error("Booking error:", error);
        }
    } else {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user_details)
            });
            alert("Ticket Updated Successfully!");
            submitBtn.textContent = "Submit";
            editIdInput.value = ""; 
        } catch (error) {
            console.error("Update error:", error);
        }
    }

    detailsform.reset();
    fetchBookings(); 
});

window.deleteBooking = async function(id) {
    if (confirm("Are you sure you want to delete this ticket?")) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });
            alert("Ticket Deleted!");
            fetchBookings();
        } catch (error) {
            console.error("Delete error:", error);
        }
    }
}

window.editBooking = function(id, name, age, phn, mail, type) {
    document.getElementById("username").value = name;
    document.getElementById("age").value = age;
    document.getElementById("phn_num").value = phn;
    document.getElementById("mail").value = mail;
    document.getElementById("category").value = type;
    
    editIdInput.value = id; 
    submitBtn.textContent = "Update Ticket"; 
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Form deggariki scroll avthundi
};
filterSelect.addEventListener("change", fetchBookings);