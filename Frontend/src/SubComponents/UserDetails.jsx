import React from 'react'

const UserDetails = ({name, email, age}) => {
  return (
    <div>
        <p>{name}</p>
        <p>{email}</p>
        <p>{age}</p>
        <button onClick={handleEdit}>Edit</button>
        <button onClick={handleDelete}>Delte</button>
    </div>
  )
}

export default UserDetails