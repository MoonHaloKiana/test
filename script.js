// 示例帖子数据
let posts = [
  {
    id: 1,
    title: "《原神》3.0版本全角色强度排行榜",
    category: "游戏攻略",
    content: "本文将为大家详细分析3.0版本中各个角色的强度定位，帮助玩家更好地进行角色培养...",
    author: "攻略达人",
    likes: 328,
    comments: 56,
    time: "2小时前",
  },
  {
    id: 2,
    title: "如何快速提升游戏技术？老玩家的5个建议",
    category: "讨论交流",
    content: "作为一名有10年游戏经验的老玩家，今天想和大家分享一些快速提升游戏技术的心得...",
    author: "游戏老鸟",
    likes: 245,
    comments: 38,
    time: "5小时前",
  },
  {
    id: 3,
    title: "【攻略】塞尔达传说：王国之泪 全神庙位置图",
    category: "游戏攻略",
    content: "整理了游戏中所有神庙的详细位置，包括坐标和到达方法，持续更新中...",
    author: "地图收集者",
    likes: 892,
    comments: 124,
    time: "1天前",
  },
  {
    id: 4,
    title: "2024年最值得期待的10款新游戏",
    category: "游戏资讯",
    content: "盘点今年下半年即将发售的重磅新作，每一款都让人期待不已！",
    author: "游戏情报员",
    likes: 567,
    comments: 89,
    time: "2天前",
  },
  {
    id: 5,
    title: "求助：这个BOSS怎么打？",
    category: "求助问答",
    content: "卡在第五章的BOSS已经3天了，有没有大佬指点一下打法？",
    author: "萌新玩家",
    likes: 45,
    comments: 67,
    time: "3小时前",
  },
]

// 用户数据（模拟存储）
let users = []
let currentUser = null

// 页面加载时初始化
document.addEventListener("DOMContentLoaded", () => {
  // 只在首页加载帖子
  if (document.getElementById("postsContainer")) {
    loadPosts()
  }
  loadUsersFromStorage()
  checkLoginStatus()

  // 搜索框回车事件
  const searchInput = document.getElementById("searchInput")
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        performSearch()
      }
    })
  }
})

// 加载帖子
function loadPosts() {
  const postsContainer = document.getElementById("postsContainer")
  postsContainer.innerHTML = ""

  posts.forEach((post) => {
    const postCard = createPostCard(post)
    postsContainer.appendChild(postCard)
  })
}

// 创建帖子卡片
function createPostCard(post) {
  const card = document.createElement("div")
  card.className = "post-card"
  card.innerHTML = `
        <div class="post-header">
            <div>
                <h3 class="post-title">${post.title}</h3>
                <span class="post-category">${post.category}</span>
            </div>
        </div>
        <p class="post-content">${post.content}</p>
        <div class="post-meta">
            <div class="post-meta-item">
                <span>👤</span>
                <span>${post.author}</span>
            </div>
            <div class="post-meta-item">
                <span>❤️</span>
                <span>${post.likes}</span>
            </div>
            <div class="post-meta-item">
                <span>💬</span>
                <span>${post.comments}</span>
            </div>
            <div class="post-meta-item">
                <span>🕒</span>
                <span>${post.time}</span>
            </div>
        </div>
    `
  return card
}

// 显示登录模态框
function showLogin() {
  document.getElementById("loginModal").style.display = "block"
}

// 显示注册模态框
function showRegister() {
  document.getElementById("registerModal").style.display = "block"
}

// 显示发帖模态框
function showNewPost() {
  if (!currentUser) {
    alert("请先登录后再发帖！")
    window.location.href = "login.html"
    return
  }
  document.getElementById("newPostModal").style.display = "block"
}

// 关闭模态框
function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none"
}

// 切换到注册
function switchToRegister() {
  closeModal("loginModal")
  showRegister()
}

// 切换到登录
function switchToLogin() {
  closeModal("registerModal")
  showLogin()
}

// 处理登录
function handleLogin(event) {
  event.preventDefault()

  const username = document.getElementById("loginUsername").value
  const password = document.getElementById("loginPassword").value

  const user = users.find((u) => (u.username === username || u.email === username) && u.password === password)

  if (user) {
    currentUser = user
    localStorage.setItem("currentUser", JSON.stringify(user))
    alert("登录成功！")
    window.location.href = "index.html"
  } else {
    alert("用户名或密码错误！")
  }
}

// 处理注册
function handleRegister(event) {
  event.preventDefault()

  const username = document.getElementById("registerUsername").value
  const email = document.getElementById("registerEmail").value
  const password = document.getElementById("registerPassword").value
  const confirmPassword = document.getElementById("registerConfirmPassword").value

  // 验证
  if (users.find((u) => u.username === username)) {
    alert("用户名已存在！")
    return
  }

  if (users.find((u) => u.email === email)) {
    alert("邮箱已被注册！")
    return
  }

  if (password !== confirmPassword) {
    alert("两次输入的密码不一致！")
    return
  }

  if (password.length < 6) {
    alert("密码长度至少为6位！")
    return
  }

  // 创建新用户
  const newUser = {
    id: Date.now(),
    username,
    email,
    password,
  }

  users.push(newUser)
  saveUsersToStorage()

  alert("注册成功！请登录。")
  window.location.href = "login.html"
}

// 处理发布新帖
function handleNewPost(event) {
  event.preventDefault()

  const currentUser = JSON.parse(localStorage.getItem("currentUser"))
  if (!currentUser) {
    alert("请先登录！")
    window.location.href = "login.html"
    return
  }

  const title = document.getElementById("postTitle").value
  const category = document.getElementById("postCategory").value
  const content = document.getElementById("postContent").value

  const categoryNames = {
    guide: "游戏攻略",
    discussion: "讨论交流",
    news: "游戏资讯",
    help: "求助问答",
  }

  const newPost = {
    id: Date.now(),
    title,
    category: categoryNames[category],
    content,
    author: currentUser.username,
    likes: 0,
    comments: 0,
    time: "刚刚",
  }

  posts.unshift(newPost)
  localStorage.setItem("forumPosts", JSON.stringify(posts))

  alert("发帖成功！")
  window.location.href = "index.html"
}

// 执行搜索
function performSearch() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase()

  if (!searchTerm) {
    alert("请输入搜索关键词！")
    return
  }

  const results = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm) ||
      post.content.toLowerCase().includes(searchTerm) ||
      post.category.toLowerCase().includes(searchTerm),
  )

  displaySearchResults(results, searchTerm)
}

// 显示搜索结果
function displaySearchResults(results, searchTerm) {
  const searchResults = document.getElementById("searchResults")

  if (results.length === 0) {
    searchResults.innerHTML = `
            <p style="text-align: center; padding: 2rem; color: var(--text-secondary);">
                没有找到包含 "${searchTerm}" 的结果
            </p>
        `
  } else {
    searchResults.innerHTML = results
      .map(
        (post) => `
            <div class="search-result-item">
                <div class="search-result-title">${highlightText(post.title, searchTerm)}</div>
                <div class="search-result-excerpt">${highlightText(post.content.substring(0, 100) + "...", searchTerm)}</div>
                <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-secondary);">
                    ${post.category} · ${post.author} · ${post.time}
                </div>
            </div>
        `,
      )
      .join("")
  }

  document.getElementById("searchModal").style.display = "block"
}

// 高亮搜索词
function highlightText(text, searchTerm) {
  const regex = new RegExp(`(${searchTerm})`, "gi")
  return text.replace(
    regex,
    '<mark style="background: var(--accent); color: var(--background); padding: 0 2px;">$1</mark>',
  )
}

// 保存用户到本地存储
function saveUsersToStorage() {
  localStorage.setItem("forumUsers", JSON.stringify(users))
}

// 从本地存储加载用户
function loadUsersFromStorage() {
  const stored = localStorage.getItem("forumUsers")
  if (stored) {
    users = JSON.parse(stored)
  }
}

// 检查登录状态
function checkLoginStatus() {
  const stored = localStorage.getItem("currentUser")
  if (stored) {
    currentUser = JSON.parse(stored)
    updateNavbar()
  }
}

// 更新导航栏
function updateNavbar() {
  const navActions = document.getElementById("navActions")
  if (navActions && currentUser) {
    navActions.innerHTML = `
            <span style="color: var(--text); margin-right: 1rem;">欢迎, ${currentUser.username}</span>
            <button class="btn-secondary" onclick="logout()">退出</button>
        `
  }
}

// 退出登录
function logout() {
  currentUser = null
  localStorage.removeItem("currentUser")
  location.reload()
}

// 点击模态框外部关闭
window.onclick = (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none"
  }
}

// 按分类过滤功能
function filterByCategory(category) {
  const filtered = posts.filter((post) => post.category === category)
  const postsContainer = document.getElementById("postsContainer")

  if (postsContainer) {
    postsContainer.innerHTML = ""
    if (filtered.length === 0) {
      postsContainer.innerHTML =
        '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">该分类暂无帖子</p>'
    } else {
      filtered.forEach((post) => {
        const postCard = createPostCard(post)
        postsContainer.appendChild(postCard)
      })
    }

    // 滚动到帖子区域
    document.getElementById("posts").scrollIntoView({ behavior: "smooth" })
  }
}

const storedPosts = localStorage.getItem("forumPosts")
if (storedPosts) {
  posts = JSON.parse(storedPosts)
}
