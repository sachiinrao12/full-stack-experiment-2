function Dashboard({ posts }) {
  const totalPosts = posts.length;

  const instagramPosts = posts.filter(
    (post) => post.platform === "Instagram"
  ).length;

  const youtubePosts = posts.filter(
    (post) => post.platform === "YouTube"
  ).length;

  const twitterPosts = posts.filter(
    (post) => post.platform === "Twitter"
  ).length;

  const facebookPosts = posts.filter(
    (post) => post.platform === "Facebook"
  ).length;

  const linkedinPosts = posts.filter(
    (post) => post.platform === "LinkedIn"
  ).length;

  return (
    <>
      <h2>📊 Dashboard</h2>

      <div className="dashboard">

        <div className="counter">
          <h3>Total Scheduled</h3>
          <p>{totalPosts}</p>
        </div>

        <div className="counter">
          <h3>📷 Instagram</h3>
          <p>{instagramPosts}</p>
        </div>

        <div className="counter">
          <h3>▶️ YouTube</h3>
          <p>{youtubePosts}</p>
        </div>

        <div className="counter">
          <h3>🐦 Twitter</h3>
          <p>{twitterPosts}</p>
        </div>

        <div className="counter">
          <h3>📘 Facebook</h3>
          <p>{facebookPosts}</p>
        </div>

        <div className="counter">
          <h3>💼 LinkedIn</h3>
          <p>{linkedinPosts}</p>
        </div>

      </div>
    </>
  );
}

export default Dashboard;
