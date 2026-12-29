const API = "/api";
let token = localStorage.getItem("blogToken");

const message = document.getElementById("message");
const sessionStatus = document.getElementById("sessionStatus");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? "#b42318" : "#167044";
}

function updateSession() {
  sessionStatus.textContent = token ? "Logged in. You can publish a blog." : "Not logged in";
}
updateSession();

async function request(url, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(url, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong.");
  return data;
}

document.getElementById("registerForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const data = await request(`${API}/auth/register`, {
      method: "POST",
      body: JSON.stringify({
        name: document.getElementById("regName").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value
      })
    });
    showMessage(data.message + " You can now log in.");
    event.target.reset();
  } catch (error) {
    showMessage(error.message, true);
  }
});

document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const data = await request(`${API}/auth/login`, {
      method: "POST",
      body: JSON.stringify({
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
      })
    });
    token = data.token;
    localStorage.setItem("blogToken", token);
    updateSession();
    showMessage(`Welcome, ${data.user.name}!`);
    event.target.reset();
  } catch (error) {
    showMessage(error.message, true);
  }
});

document.getElementById("logoutButton").addEventListener("click", () => {
  token = null;
  localStorage.removeItem("blogToken");
  updateSession();
  showMessage("Logged out.");
});

document.getElementById("blogForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const data = await request(`${API}/blogs`, {
      method: "POST",
      body: JSON.stringify({
        title: document.getElementById("blogTitle").value,
        content: document.getElementById("blogContent").value
      })
    });
    showMessage(data.message);
    event.target.reset();
    loadBlogs();
  } catch (error) {
    showMessage(error.message, true);
  }
});

async function loadBlogs() {
  const list = document.getElementById("blogsList");
  try {
    const blogs = await request(`${API}/blogs`);
    list.innerHTML = "";
    if (blogs.length === 0) {
      list.textContent = "No blogs published yet.";
      return;
    }

    blogs.forEach((blog) => {
      const article = document.createElement("article");
      article.className = "blog-card";

      const title = document.createElement("h3");
      title.textContent = blog.title;

      const content = document.createElement("p");
      content.textContent = blog.content;

      const meta = document.createElement("div");
      meta.className = "blog-meta";
      const authorName = blog.author ? blog.author.name : "Unknown author";
      meta.textContent = `By ${authorName} • ${new Date(blog.createdAt).toLocaleString()}`;

      article.append(title, content, meta);
      list.appendChild(article);
    });
  } catch (error) {
    list.textContent = error.message;
  }
}

document.getElementById("refreshButton").addEventListener("click", loadBlogs);
loadBlogs();
