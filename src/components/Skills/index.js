import './index.css'

const Skills = props => {
  const {skillDetails} = props
  console.log()
  return (
    <li className="skill-item">
      <img
        src={skillDetails?.imageUrl}
        alt={skillDetails?.name}
        className="skill-img"
      />
      <p className="skill-name">{skillDetails?.name}</p>
    </li>
  )
}

export default Skills
