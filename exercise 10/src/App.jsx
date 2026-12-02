import UserList from "./UserList";


const App = () => {

  const Users = ([
    { id: 1, name: "khalid", Email: "khalid@gmail.com" },
    { id: 2, name: "asmo", Email: "asmo@gmail.com" },
    { id: 3, name: "farah", Email: "farah@gmail.com" },
    { id: 4, name: "abdul", Email: "abdulah1@gmail.com" }

  ]);

  return (
    <UserList Users={Users} />
  )

}
export default App;