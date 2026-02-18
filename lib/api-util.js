export async function getAllMeetups() {
  const response = await fetch("http://localhost:3000/api/all-meetups");
  const data = await response.json();
  return data.meetups.map((meetup) => ({
    ...meetup,
    _id: meetup._id.toString(),
  }));
}

export async function getSingleMeetup(id) {
  const allMeetups = await getAllMeetups();
  const singleMeetup = allMeetups.find(
    (meetup) => meetup._id.toString() === id.toString()
  );

  return singleMeetup;
}
