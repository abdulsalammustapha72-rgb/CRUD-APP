const form = document.getElementById('postForm')
const titleEl = document.getElementById('title')
const contentEl = document.getElementById('content')
const postsContainer = document.getElementById('posts')

let posts = JSON.parse(localStorage.getItem('posts')) || []

let editIndex = null

const savePosts = () => {
    localStorage.setItem('posts', JSON.stringify(posts))
}

const renderPost = () => {
    postsContainer.innerHTML = ''

    posts.forEach((post, index) => {
        postsContainer.innerHTML += `
            <div class="post">
                <h2>${post.title}</h2>
                <p>${post.content}</p>
                <section class="btn-section">
                    <button data-edit="${index}">
                        Edit
                    </button>
                    <button data-delete="${index}">
                        Delete
                    </button>
                </section>
            </div>
        `
    })
}

form.addEventListener('submit', e => {
    e.preventDefault()

    const newPost = {
        title: titleEl.value,
        content: contentEl.value
    }

    if (editIndex === null) {
        posts.push(newPost)
    } else {
        posts[editIndex] = newPost
        editIndex = null
    }

    savePosts()
    renderPost()

    form.reset()
})

postsContainer.addEventListener('click', e => {

    const editBtn = e.target.dataset.edit
    const delBtn = e.target.dataset.delete

    if (editBtn !== undefined) {
        titleEl.value = posts[editBtn].title
        contentEl.value = posts[editBtn].content

        editIndex = editBtn
    }

    if (delBtn !== undefined) {
        posts.splice(delBtn, 1)
    }

    savePosts()
    renderPost()
})

renderPost()