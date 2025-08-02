import React, { useContext } from 'react';
import { UserContext } from '../context/usercontext';

function Profile() {
  const { user } = useContext(UserContext);

  if (!user) {
    return <div className="text-center text-red-500">Please login</div>;
  }

  return (
    <div className="text-center text-green-600">
      Welcome, <strong>{user.username}</strong>!
    </div>
  );
}

export default Profile;
