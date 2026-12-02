
const UserList = ({ Users }) => {


    return (
        <div>
            <h1>User list</h1>

            {Users.length > 0 ? (

                <ul>
                    {Users.map((User) => (
                        <li key={User.id}> {User.name} ({User.Email}) ({User.id})</li>
                    ))}



                </ul>


            ) : <p>No users found</p>
            }

        </div>

    )



}
export default UserList;