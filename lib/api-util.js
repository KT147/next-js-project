export async function getAllMeetups() {
    const response = await fetch("http://localhost:3000/api/all-meetups")
    const data = await response.json()
    return data;
}