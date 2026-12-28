
const USER_API = "http://localhost:5001/api/users";
const MEDICINE_API = "http://localhost:5002/api/medicines";

// 1. Register User
export const registerUser = async (data) => {
    const response = await fetch(`${USER_API}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Registration failed");
    }

    return result;
};

// 2. Login User
export const loginUser = async (data) => {
    const response = await fetch(`${USER_API}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Login failed");
    }

    return result;
};

// 3. Add Medicine
export const addMedicine = async (data) => {
    const response = await fetch(MEDICINE_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to add medicine");
    }

    return result;
};

// 4. Get All Medicines of User
export const getMedicines = async (userId) => {
    const response = await fetch(
        `${MEDICINE_API}/user/${userId}`
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to get medicines");
    }

    return result;
};

// 5. Delete Medicine
export const deleteMedicine = async (id, userId) => {
    const response = await fetch(
        `${MEDICINE_API}/${id}/${userId}`,
        {
            method: "DELETE"
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Delete failed");
    }

    return result;
};

// 6. Mark Medicine as Taken
export const markMedicineTaken = async (id, userId) => {
    const response = await fetch(
        `${MEDICINE_API}/${id}/taken`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ userId })
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Update failed");
    }

    return result;
};
