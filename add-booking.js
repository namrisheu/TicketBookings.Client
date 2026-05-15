const API_BASE_URL = "http://localhost:5273/bookings";

const storeHttp = {
    async getAll() {
        const res = await fetch(API_BASE_URL);

        if (!res.ok) {
            throw new Error(`Failed to load bookings: ${res.status}`);
        }

        return res.json();
    },

    async getById(id) {
        const res = await fetch(`${API_BASE_URL}/${id}`);

        if (res.status === 404) {
            return null;
        }

        if (!res.ok) {
            throw new Error(`Failed to load booking ${id}: ${res.status}`);
        }

        return res.json();
    },

    async add(booking) {
        const res = await fetch(API_BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(booking)
        });

        if (!res.ok) {
            throw new Error(`Failed to create booking: ${res.status}`);
        }

        return res.json();
    },

    async update(id, booking) {
        const res = await fetch(`${API_BASE_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ...booking, id })
        });

        if (res.status === 404) {
            return false;
        }

        if (!res.ok) {
            throw new Error(`Failed to update booking ${id}: ${res.status}`);
        }

        return true;
    },

    async delete(id) {
        const res = await fetch(`${API_BASE_URL}/${id}`, {
            method: "DELETE"
        });

        if (res.status === 404) {
            return false;
        }

        if (!res.ok) {
            throw new Error(`Failed to delete booking ${id}: ${res.status}`);
        }

        return true;
    }
};
