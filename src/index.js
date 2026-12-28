import './style.css'
import todosvg from './images/todo.svg'

const todologo = document.querySelector(".todo-logo")
const todoImage = document.createElement("img")
todoImage.src = todosvg
todologo.append(todoImage)