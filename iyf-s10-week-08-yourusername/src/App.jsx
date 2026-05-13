import './App.css'

import Header from './components/Header'
import Greeting from './components/Greeting'
import PostCard from './components/PostCard'
import Button from './components/Button'
import Counter from './components/Counter'
import UserForm from './components/UserForm'

function App() {
  const posts = [
    {
      id: 1,
      title: "Getting Started with React",
      excerpt: "Learn the basics of React and how components work.",
      author: "John Doe",
      date: "Jan 15, 2026"
    },
    {
      id: 2,
      title: "JavaScript Best Practices",
      excerpt: "Write cleaner and more efficient JavaScript code.",
      author: "Jane Smith",
      date: "Jan 10, 2026"
    },
    {
      id: 3,
      title: "Understanding Props in React",
      excerpt: "Learn how to pass data between components.",
      author: "Alice Johnson",
      date: "Jan 05, 2026"
    }
  ];

  const currentDate = new Date().toLocaleDateString();
  const currentHour = new Date().getHours();

  let timeMessage;

  if (currentHour < 12) {
    timeMessage = "Good morning ☀️";
  } else if (currentHour < 18) {
    timeMessage = "Good afternoon 🌤️";
  } else {
    timeMessage = "Good evening 🌙";
  }

  return (
    <div className="app">
      {/* HEADER */}
      <Header />

      {/* TITLE */}
      <h1>CommunityHub Dashboard</h1>

      {/* GREETINGS */}
      <Greeting name="Alice" />
      <Greeting name="Bob" />
      <Greeting name="Charlie" />

      {/* BUTTONS */}
      <div style={{ margin: "20px 0" }}>
        <Button text="Submit" variant="primary" />
        <Button text="Cancel" variant="secondary" />
        <Button text="Delete" variant="danger" />
        <Button />
      </div>

      {/* COUNTER COMPONENT */}
      <section>
        <h2>Counter Section</h2>
        <Counter />
      </section>

      {/* USER FORM COMPONENT */}
      <section>
        <h2>User Form</h2>
        <UserForm />
      </section>

      {/* DATE + TIME */}
      <p>Today's date is: {currentDate}</p>
      <h2>{timeMessage}</h2>

      {/* POSTS */}
      <h2>Latest Posts</h2>

      <div className="post-list">
        {posts.map(post => (
          <PostCard
            key={post.id}
            title={post.title}
            excerpt={post.excerpt}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </div>
  );
}

export default App;