import { renderTasks } from './modules/renderTasks.js'
import { tasks } from './modules/tasks.js'

renderTasks()

const button = document.getElementById('add')
const input = document.getElementById('field')

button.addEventListener('click', () => {
    input.classList.remove('error')

    if (input.value === '') {
        input.classList.add('error')
        return
    }

    fetch('https://wedev-api.sky.pro/api/v1/albert/comments', {
        method: 'POST',
        body: JSON.stringify({  name: 'Albert', text: input.value.replaceAll('<', '&lt;').replaceAll('>', '&gt;') })
    })
        .then(response => response.json())
        .then(data => console.log(data))

    input.value = ''

    renderTasks()
})
