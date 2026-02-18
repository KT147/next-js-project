import { useEffect, useState } from "react";
import MeetupList from "../components/meetups/MeetupList";
import { getAllMeetups } from "../lib/api-util";

function HomePage({ meetups }) {
  // const [meetups, setMeetups] = useState([])

  // useEffect(() => {
  //   async function fetchMeetups() {
  //     const response = await fetch("/api/all-meetups");
  //     const data = await response.json();
  //     setMeetups(data.meetups);
  //   }
  //   fetchMeetups();
  // }, []);

  return (
    <>
      <MeetupList meetups={meetups} />
    </>
  );
}

export async function getStaticProps() {
  const meetups = await getAllMeetups();
  return {
    props: {
      meetups: meetups,
    },
    revalidate: 600
  };
}

export default HomePage;
