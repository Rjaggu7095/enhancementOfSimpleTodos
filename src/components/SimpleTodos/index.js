import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

class SimpleTodos extends Component {
  state = {
    todosList: [
      {id: 1, title: 'Book the ticket for today evening', completed: false},
      {id: 2, title: 'Rent the movie for tomorrow movie night', completed: false},
      {id: 3, title: 'Confirm the slot for the yoga session tomorrow morning', completed: false},
      {id: 4, title: 'Drop the parcel at Bloomingdale', completed: false},
      {id: 5, title: 'Order fruits on Big Basket', completed: false},
      {id: 6, title: 'Fix the production issue', completed: false},
      {id: 7, title: 'Confirm my slot for Saturday Night', completed: false},
      {id: 8, title: 'Get essentials for Sunday car wash', completed: false},
    ],
    newTodoTitle: '',
  }

  handleChange = event => {
    this.setState({newTodoTitle: event.target.value})
  }

  handleAddTodo = () => {
    const {newTodoTitle, todosList} = this.state
    if (newTodoTitle === '') return

    // Extract number at end (if exists)
    const match = newTodoTitle.match(/(\d+)$/)
    const count = match ? parseInt(match[1]) : 1

    // Remove number from title
    const title = match
      ? newTodoTitle.replace(/\d+$/, '').trim()
      : newTodoTitle

    const newTodos = Array.from({length: count}, (_, index) => ({
      id: todosList.length + index + 1,
      title,
      completed: false,
    }))

    this.setState({
      todosList: [...todosList, ...newTodos],
      newTodoTitle: '',
    })
  }

  deleteTodo = id => {
    const {todosList} = this.state
    this.setState({
      todosList: todosList.filter(todo => todo.id !== id),
    })
  }

  toggleComplete = id => {
    const {todosList} = this.state
    this.setState({
      todosList: todosList.map(todo =>
        todo.id === id ? {...todo, completed: !todo.completed} : todo,
      ),
    })
  }

  render() {
    const {todosList, newTodoTitle} = this.state
    return (
      <div className="container">
        <div className="inner-container">
          <h1 className="heading">Simple Todos</h1>

          <div className="add-todo">
            <input
              type="text"
              value={newTodoTitle}
              onChange={this.handleChange}
              placeholder="Enter todo"
            />
            <button type="button" onClick={this.handleAddTodo}>
              Add
            </button>
          </div>

          <ul className="todos-list">
            {todosList.map(todo => (
              <TodoItem
                key={todo.id}
                todoDetails={todo}
                deleteTodo={this.deleteTodo}
                toggleComplete={this.toggleComplete}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
