import { useState } from 'react'

export default function FormSubmit() {
  const [username, setUsername] = useState('')
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [gender, setGender] = useState('')
  const [hobbies, setHobbies] = useState([])
  const [role, setRole] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const genderOptions = [
    { name: 'Male', value: 'male' },
    { name: 'Female', value: 'female' },
    { name: 'Others', value: 'others' }
  ]

  const hobbyOptions = [
    { name: 'Music', value: 'music' },
    { name: 'Movies', value: 'movies' },
    { name: 'Plastic Model', value: 'plastic_model' }
  ]

  const roleOptions = [
    { name: 'General staff', value: 'general_staff' },
    { name: 'Developer', value: 'developer' },
    { name: 'System Analyst', value: 'system_analyst' }
  ]

  function onHobbiesToggle(event) {
    const targetValue = event.target.value
    const isChecked = event.target.checked

    if (!isChecked) {
      setHobbies((prev) => {
        return prev.filter((item) => {
          if (item == targetValue) return false
          else return true
        })
      })
    } else {
      setHobbies((prev) => {
        return [...prev, targetValue]
      })
    }
  }

  function handleSubmit() {
    setIsSubmitted(true)
  }

  function handleBack() {
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return (
      <div>
        <h3>Submission Data</h3>
        <p>Username: {username}</p>
        <p>Firstname: {firstname}</p>
        <p>Lastname: {lastname}</p>
        <p>Gender: {gender}</p>
        <p>Hobbies: {hobbies.join(', ')}</p>
        <p>Role: {role}</p>
        <button onClick={handleBack}>Back</button>
      </div>
    )
  }

  return (
    <div>
      <h3>Registration Form</h3>
      <form>
        <div>
          <label>Username: </label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
          <label>Firstname: </label>
          <input type="text" value={firstname} onChange={(e) => setFirstname(e.target.value)} />
        </div>
        <div>
          <label>Lastname: </label>
          <input type="text" value={lastname} onChange={(e) => setLastname(e.target.value)} />
        </div>
        <div>
          <label>Gender: </label>
          {genderOptions.map((item) => (
            <span key={item.value}>
              <input
                type="radio"
                id={'submit_' + item.value}
                name="gender"
                value={item.value}
                checked={gender === item.value}
                onChange={(e) => setGender(e.target.value)}
              />
              <label htmlFor={'submit_' + item.value}>{item.name}</label>
            </span>
          ))}
        </div>
        <div>
          <label>Hobbies: </label>
          {hobbyOptions.map((item) => (
            <span key={item.value}>
              <input
                type="checkbox"
                id={'submit_' + item.value}
                name="hobbies"
                value={item.value}
                onChange={onHobbiesToggle}
              />
              <label htmlFor={'submit_' + item.value}>{item.name}</label>
            </span>
          ))}
        </div>
        <div>
          <label>Apply Role: </label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">-- Select --</option>
            {roleOptions.map((item) => (
              <option key={item.value} value={item.value}>{item.name}</option>
            ))}
          </select>
        </div>
      </form>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}