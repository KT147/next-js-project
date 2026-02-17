import { useEffect, useState } from 'react';
import MeetupList from '../components/meetups/MeetupList'

function HomePage() {

  const [meetups, setMeetups] = useState([])

  useEffect(() => {
    async function fetchMeetups() {
      const response = await fetch("/api/all-meetups");
      const data = await response.json();
      setMeetups(data.meetups);
    }
    fetchMeetups();
  }, []);
  

  return (
    <>
    <MeetupList meetups={meetups}/>
    </>
  )
}

// export async function getServerSideProps() {
//   const meetups = await getAllMeetups()
//   return {
//     props: {
//       meetups
//     }
//   }
// }

export default HomePage