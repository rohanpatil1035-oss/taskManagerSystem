let addnewTask = document.querySelector('#addTask')
let formBox = document.querySelector('.formBox')
let close = document.querySelector('.close')
let total = document.querySelector('.total')
let totalComplete = document.querySelector('.totalComplete')
let pending = document.querySelector('.pending')
let form = document.querySelector('form')
let card = document.querySelector('.card')
let main = document.querySelector('main')
let theme = document.querySelector('.theme')

let taskArr = JSON.parse(localStorage.getItem("tasks")) || []

let totalTask = Number(localStorage.getItem("totalTask")) || taskArr.length
let totalCompleteTask = Number(localStorage.getItem("totalCompleteTask")) || taskArr.filter(task => task.iscomplete === "Completed").length
let totalPendingTask = Number(localStorage.getItem("totalPendingTask")) || taskArr.filter(task => task.iscomplete === "Pending").length

let index = null
let isEditable = false
let currentColor = "green"
let bgColor = "rgba(38, 255, 0, 0.13)"
let isVisible

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(taskArr))
    localStorage.setItem("totalTask", totalTask)
    localStorage.setItem("totalCompleteTask", totalCompleteTask)
    localStorage.setItem("totalPendingTask", totalPendingTask)
}

function updateCounts() {
    total.innerHTML = `Total: ${totalTask}`
    totalComplete.innerHTML = `Complete: ${totalCompleteTask}`
    pending.innerHTML = `Pending: ${totalPendingTask}`
}

function ui() {
    card.innerHTML = ""

    taskArr.forEach((elem, idx) => {

        if (elem.iscomplete === "Completed") {
            currentColor = "green"
            bgColor = "rgba(38, 255, 0, 0.13)"
            isVisible = "none"
        } else {
            currentColor = "orange"
            bgColor = "rgba(255, 200, 0, 0.13)"
            isVisible = "flex"
        }

        card.innerHTML += `
        <div style="border-left:solid 5px ${currentColor}" class="taskCard">
            <div class="status">
                <i style="color:${currentColor};background-color:${bgColor}" class="ri-checkbox-circle-line"></i>
                <button style="color:${currentColor};background-color:${bgColor}">
                    ${elem.iscomplete}
                </button>
            </div>

            <div class="text">
                <h3>${elem.title}</h3>
                <p><i class="ri-folder-2-line"></i> Category: ${elem.category}</p>
                <p><i class="ri-calendar-line"></i> Due Date: ${elem.date}</p>
            </div>

            <div class="btn">
                <button onclick="completeTaskNow(${idx})" id="complete" style="display:${isVisible}">
                    Complete
                </button>

                <button onclick="edit(${idx})" class="edit">
                    <i class="ri-edit-box-line"></i> Edit
                </button>

                <button onclick="Del(${idx})" class="delete">
                    <i class="ri-delete-bin-6-line"></i> Delete
                </button>
            </div>
        </div>`
    })
}

function applyTheme(themeType) {

    if (themeType === "dark") {

        main.classList.add('themeBtn')
        theme.innerHTML = `<i class="ri-sun-fill"></i>`
        theme.style.color = 'orange'
        form.style.backgroundColor = 'black'
        form.style.color = 'white'
        form.style.boxShadow = '5px 5px 5px 5px rgb(2,118,136)'

    } else {

        main.classList.remove('themeBtn')
        theme.innerHTML = `<i class="ri-sun-line"></i>`
        theme.style.color = 'black'
        form.style.backgroundColor = 'white'
        form.style.color = 'black'
        form.style.boxShadow = '5px 5px 5px 5px rgb(0,117,0)'
    }
}

updateCounts()
ui()

let savedTheme = localStorage.getItem("theme") || "light"
applyTheme(savedTheme)

addnewTask.addEventListener('click', () => {
    formBox.style.display = 'flex'
})

close.addEventListener('click', () => {
    formBox.style.display = 'none'
})

form.addEventListener('submit', (events) => {

    events.preventDefault()

    let title = form[0].value
    let category = form[1].value
    let date = form[2].value

    if (
        title.trim() === "" ||
        category.trim() === "" ||
        date.trim() === ""
    ) {
        alert('All fields are mandatory')
        return
    }

    if (isEditable) {

        let idx = Number(index)

        taskArr[idx] = {
            title,
            category,
            date,
            iscomplete: taskArr[idx].iscomplete
        }

    } else {

        taskArr.push({
            title,
            category,
            date,
            iscomplete: "Pending"
        })

        totalTask++
        totalPendingTask++
    }

    updateCounts()
    saveData()
    ui()

    isEditable = false
    formBox.style.display = 'none'
    form.reset()
})

function edit(idx) {

    formBox.style.display = 'flex'
    index = idx
    isEditable = true

    form[0].value = taskArr[idx].title
    form[1].value = taskArr[idx].category
    form[2].value = taskArr[idx].date
}

function Del(idx) {

    totalTask--

    if (taskArr[idx].iscomplete === "Completed") {
        totalCompleteTask--
    } else {
        totalPendingTask--
    }

    taskArr.splice(idx, 1)

    updateCounts()
    saveData()
    ui()
}

function completeTaskNow(idx) {

    if (taskArr[idx].iscomplete === "Completed") return

    taskArr[idx].iscomplete = "Completed"

    totalCompleteTask++
    totalPendingTask--

    updateCounts()
    saveData()
    ui()
}

theme.addEventListener('click', () => {

    if (main.classList.contains('themeBtn')) {

        applyTheme("light")
        localStorage.setItem("theme", "light")

    } else {

        applyTheme("dark")
        localStorage.setItem("theme", "dark")
    }
})