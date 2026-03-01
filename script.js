const searchBtn = document.getElementById("searchBtn");
const profile = document.getElementById("profile");

searchBtn.addEventListener("click", async () => {
  const username = document.getElementById("username").value.trim();
  if(!username) {
    alert("please Enter a username");
    return;
  }
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if(!response.ok) {
      throw new Error("User Not found");
    }
    const data = await response.json();
    localStorage.setItem("githubInfo", JSON.stringify(data));
    displayProfile(data);
  }catch(error) {
    profile.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
});

function displayProfile(user) {
    profile.innerHTML = `
    <img class="img-rofile" src="${user.avatar_url}" width="120"/>
    <div class="profile-info">
      <h3 class="userTitle">${user.name || user.login}</h3>
      <p class="heading">Followers: ${user.followers}</p>
      <p class="heading">Following: ${user.following}</p>
      <p class="heading">Public Repos: ${user.public_repos}</p>
      <a class="profile-url" href="${user.html_url}" target="_blank">View Profile</a>
    </div>
    `;
  }
window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("githubInfo");

  if (saved) {
    displayProfile(JSON.parse(saved));
  }
});
