import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import style from './kanbanBoard.module.sass';
import { Header } from '../header/Header';
import { Footer } from '../footer/Footer';

export function KanbanBoard() {
  const navigate = useNavigate();

  const openTaskModal = taskId => {
    navigate(`/task/${taskId}`);
  };

  const columns = [
    { name: 'Бэклог', key: 'backlog' },
    { name: 'Готово', key: 'ready' },
    { name: 'В процессе', key: 'inProgress' },
    { name: 'Завершено', key: 'done' },
  ];

  const [tasks, setTasks] = useState(() => {
    const savedTask = localStorage.getItem('schluesselname');
    return savedTask
      ? JSON.parse(savedTask)
      : { backlog: [], ready: [], inProgress: [], done: [] };
  });

  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    const savedTask = localStorage.getItem('schluesselname');
    if (savedTask) {
      setTasks(JSON.parse(savedTask));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('schluesselname', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() !== '') {
      const taskId = Math.random().toString();
      setTasks(prev => ({
        ...prev,
        backlog: [...prev.backlog, { id: taskId, text: newTask.trim() }],
      }));
      setNewTask('');
    }
  };

  const moveTask = (taskId, from, to) => {
    if (taskId) {
      setTasks(prev => {
        const task = prev[from].find(t => t.id === taskId);
        return {
          ...prev,
          [from]: prev[from].filter(t => t.id !== taskId),
          [to]: [...prev[to], task],
        };
      });
    }
  };

  // Рассчитываем количество активных и завершенных задач
  const activeTasksCount =
    tasks.backlog.length + tasks.ready.length + tasks.inProgress.length;
  const finishedTasksCount = tasks.done.length;

  return (
    <>
      <Header />
      <div className={style.kanban}>
        {columns.map((column, index) => (
          <div key={column.key}>
            <div>{column.name}</div>
            <div className={style.columnContent}>
              {column.key === 'backlog' ? (
                <div className={style.taskInput}>
                  <input
                    type='text'
                    value={newTask}
                    onChange={e => setNewTask(e.target.value)}
                    placeholder='Новая задача'
                    onKeyPress={e => e.key === 'Enter' && addTask()}
                  />
                  <button
                    onClick={addTask}
                    className={style.addButton}
                    disabled={!newTask.trim()}
                  >
                    Добавить карточку
                  </button>
                </div>
              ) : index > 0 ? (
                <div className={style.selectWrapper}>
                  <select
                    onChange={e =>
                      moveTask(
                        e.target.value,
                        columns[index - 1].key,
                        column.key
                      )
                    }
                    className={style.customSelect}
                    value=''
                    disabled={tasks[columns[index - 1].key].length === 0}
                  >
                    <option value='' disabled>
                      Выберите задачу
                    </option>
                    {tasks[columns[index - 1].key].map(task => (
                      <option key={task.id} value={task.id}>
                        {task.text}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
              <div className={style.taskList}>
                {tasks[column.key].length > 0 ? (
                  tasks[column.key].map(task => (
                    <button
                      key={task.id}
                      onClick={() => openTaskModal(task.id)}
                      className={style.taskCard}
                    >
                      {task.text}
                    </button>
                  ))
                ) : (
                  <div className={style.emptyState}>Нет задач</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer
        activeTasksCount={activeTasksCount}
        finishedTasksCount={finishedTasksCount}
      />
    </>
  );
}