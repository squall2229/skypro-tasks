import { tasks, updateTasks } from './tasks.js'
import { initDeleteListeners } from './initListeners.js'

export const renderTasks = () => {
    fetch('https://wedev-api.sky.pro/api/v1/albert/comments', {
        method: 'GET',
    })
        .then((response) => response.json())
        .then((data) => {
            updateTasks(data.comments)
            const list = document.getElementById('list')
            console.log(tasks)
            const tasksHtml = tasks
                .map((task, index) => {
                    return `<li><span>${task.text}</span><button class="delete" data-index="${index}">удалить</button></li>`
                })
                .join('')

            list.innerHTML = tasksHtml

            initDeleteListeners()
        })

}
