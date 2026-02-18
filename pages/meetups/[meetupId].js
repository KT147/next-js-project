import Head from "next/head";
import MeetupDetails from "../../components/meetups/MeetupDetails";
import { getAllMeetups, getSingleMeetup } from "../../lib/api-util";

function MeetupDetailsPage({ meetup }) {
  return (
    <>
      <Head>
        <title>{...meetup.title}</title>
      </Head>
      <MeetupDetails {...meetup} />
    </>
  );
}

export async function getStaticProps(context) {
  const id = context.params.meetupId;
  const meetup = await getSingleMeetup(id);

  return {
    props: {
      meetup,
    },
    revalidate: 600,
  };
}

export async function getStaticPaths() {
  const meetups = await getAllMeetups();

  const paths = meetups.map((meetup) => ({
    params: { meetupId: meetup._id },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export default MeetupDetailsPage;
