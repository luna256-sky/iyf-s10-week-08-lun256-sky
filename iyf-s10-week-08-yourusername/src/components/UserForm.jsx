import { useState } from 'react'

function UserForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log('Form Submitted:')
    console.log({ name, email, age })

    // reset form after submit
    setName('')
    setEmail('')
    setAge(0)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>User Form</h2>

      {/* Name */}
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      {/* Email */}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      {/* Age */}
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Age"
      />

      {/* Submit button */}
      <button type="submit">Submit</button>

      {/* Live preview (optional but useful) */}
      <div style={{ marginTop: "10px" }}>
        <p><strong>Preview:</strong></p>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <p>Age: {age}</p>
      </div>
    </form>
  )
}

export default UserForm