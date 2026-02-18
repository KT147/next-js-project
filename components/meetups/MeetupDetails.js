import Image from "next/image"
import Card from "../ui/Card"
import classes from "./MeetupItem.module.css"

function MeetupDetails({ title, image, address, description }) {
  return (
    <li className={classes.item}>
    <Card>
      <div className={classes.image}>
        <Image src={image} alt={title} height={300} width={600} />
      </div>
      <div className={classes.content}>
        <h3>{title}</h3>
        <address>{address}</address>
        <p>{description}</p>
      </div>
    </Card>
  </li>
  )
}

export default MeetupDetails